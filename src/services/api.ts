import { createClient } from '@supabase/supabase-js';
import type {
  User,
  Business,
  Coupon,
  Redemption,
  Review,
  DealZone,
  PunchCard,
  EarnedReward,
  ApiResponse,
  PaginatedResponse,
} from '../types';

// Initialize Supabase client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase environment variables not configured. Using mock data.');
}

// Valid placeholders keep the visual demo usable without sending any requests.
export const supabase = createClient(
  supabaseUrl || 'https://dealzone-demo.supabase.co',
  supabaseAnonKey || 'dealzone-demo-anon-key'
);

// Type-safe response wrapper
async function apiCall<T>(
  promise: Promise<{ data: T | null; error: any }>,
  errorMessage: string
): Promise<T> {
  try {
    const { data, error } = await promise;
    if (error) throw new Error(error.message);
    if (!data) throw new Error(errorMessage);
    return data;
  } catch (err) {
    console.error(errorMessage, err);
    throw err;
  }
}

// ============================================================================
// Authentication
// ============================================================================

export async function signUp(email: string, password: string, name: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name },
    },
  });
  if (error) throw error;
  return data;
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getCurrentUser() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error) throw error;
  return user;
}

export async function getUserProfile(userId: string): Promise<User> {
  return apiCall(
    supabase.from('users').select('*').eq('id', userId).single(),
    'Failed to fetch user profile'
  );
}

export async function updateUserProfile(
  userId: string,
  updates: Partial<User>
): Promise<User> {
  return apiCall(
    supabase.from('users').update(updates).eq('id', userId).select().single(),
    'Failed to update user profile'
  );
}

// ============================================================================
// Coupons
// ============================================================================

export async function getCoupons(
  filters?: { businessId?: string; status?: string; page?: number; pageSize?: number }
): Promise<PaginatedResponse<Coupon>> {
  let query = supabase.from('coupons').select('*', { count: 'exact' });

  if (filters?.businessId) {
    query = query.eq('business_id', filters.businessId);
  }
  if (filters?.status) {
    query = query.eq('status', filters.status);
  }

  const page = filters?.page || 1;
  const pageSize = filters?.pageSize || 20;
  const offset = (page - 1) * pageSize;

  const { data, error, count } = await query.range(offset, offset + pageSize - 1);

  if (error) throw error;

  return {
    data: data || [],
    total: count || 0,
    page,
    page_size: pageSize,
    has_more: (count || 0) > offset + pageSize,
  };
}

export async function getCoupon(couponId: string): Promise<Coupon> {
  return apiCall(
    supabase.from('coupons').select('*').eq('id', couponId).single(),
    'Failed to fetch coupon'
  );
}

export async function getNearestCoupons(
  location: { lat: number; lng: number },
  radiusMiles: number = 5
): Promise<Coupon[]> {
  // This uses Supabase PostGIS support for proximity search
  // For now, return all active coupons (implementation requires PostGIS setup)
  const { data, error } = await supabase
    .from('coupons')
    .select('*')
    .eq('is_live', true)
    .eq('status', 'active');

  if (error) throw error;
  return data || [];
}

// ============================================================================
// Businesses
// ============================================================================

export async function getBusinesses(
  filters?: { categoryId?: string; verified?: boolean }
): Promise<Business[]> {
  let query = supabase.from('businesses').select('*');

  if (filters?.categoryId) {
    query = query.eq('category', filters.categoryId);
  }
  if (filters?.verified !== undefined) {
    query = query.eq('is_verified', filters.verified);
  }

  const { data, error } = await query;

  if (error) throw error;
  return data || [];
}

export async function getBusiness(businessId: string): Promise<Business> {
  return apiCall(
    supabase.from('businesses').select('*').eq('id', businessId).single(),
    'Failed to fetch business'
  );
}

export async function getBusinessCoupons(businessId: string): Promise<Coupon[]> {
  const { data, error } = await supabase
    .from('coupons')
    .select('*')
    .eq('business_id', businessId)
    .eq('is_live', true);

  if (error) throw error;
  return data || [];
}

// ============================================================================
// Redemptions
// ============================================================================

export async function createRedemption(
  userId: string,
  couponId: string,
  businessId: string,
  redemptionCode: string,
  amountSaved: number
): Promise<Redemption> {
  return apiCall(
    supabase
      .from('redemptions')
      .insert({
        user_id: userId,
        coupon_id: couponId,
        business_id: businessId,
        redemption_code: redemptionCode,
        amount_saved: amountSaved,
        status: 'pending',
      })
      .select()
      .single(),
    'Failed to create redemption'
  );
}

export async function getUserRedemptions(userId: string): Promise<Redemption[]> {
  const { data, error } = await supabase
    .from('redemptions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function updateRedemptionStatus(
  redemptionId: string,
  status: 'pending' | 'validated' | 'redeemed'
): Promise<Redemption> {
  return apiCall(
    supabase
      .from('redemptions')
      .update({ status, redeemed_at: status === 'redeemed' ? new Date().toISOString() : null })
      .eq('id', redemptionId)
      .select()
      .single(),
    'Failed to update redemption status'
  );
}

// ============================================================================
// Reviews
// ============================================================================

export async function createReview(
  userId: string,
  businessId: string,
  couponId: string | undefined,
  rating: number,
  text: string,
  tags: string[],
  authorName: string,
  authorInitials: string,
  authorColor: string
): Promise<Review> {
  return apiCall(
    supabase
      .from('reviews')
      .insert({
        user_id: userId,
        business_id: businessId,
        coupon_id: couponId || null,
        rating,
        text,
        tags,
        author_name: authorName,
        author_initials: authorInitials,
        author_color: authorColor,
        is_verified: true,
      })
      .select()
      .single(),
    'Failed to create review'
  );
}

export async function getBusinessReviews(businessId: string): Promise<Review[]> {
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('business_id', businessId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function getReviewsFeed(
  page: number = 1,
  pageSize: number = 20,
  sortBy: 'newest' | 'helpful' | 'rating' = 'newest'
): Promise<PaginatedResponse<Review>> {
  let query = supabase.from('reviews').select('*', { count: 'exact' });

  if (sortBy === 'helpful') {
    query = query.order('helpful_votes', { ascending: false });
  } else if (sortBy === 'rating') {
    query = query.order('rating', { ascending: false });
  } else {
    query = query.order('created_at', { ascending: false });
  }

  const offset = (page - 1) * pageSize;
  const { data, error, count } = await query.range(offset, offset + pageSize - 1);

  if (error) throw error;

  return {
    data: data || [],
    total: count || 0,
    page,
    page_size: pageSize,
    has_more: (count || 0) > offset + pageSize,
  };
}

// ============================================================================
// Zones
// ============================================================================

export async function getZones(): Promise<DealZone[]> {
  const { data, error } = await supabase.from('zones').select('*');

  if (error) throw error;
  return data || [];
}

export async function getZone(zoneId: string): Promise<DealZone> {
  return apiCall(
    supabase.from('zones').select('*').eq('id', zoneId).single(),
    'Failed to fetch zone'
  );
}

export async function getZoneBusinesses(zoneId: string): Promise<Business[]> {
  const { data, error } = await supabase
    .from('businesses')
    .select('*')
    .eq('deal_zone_id', zoneId);

  if (error) throw error;
  return data || [];
}

// ============================================================================
// Punch Cards
// ============================================================================

export async function getUserPunchCards(userId: string): Promise<PunchCard[]> {
  const { data, error } = await supabase
    .from('punch_cards')
    .select('*')
    .eq('user_id', userId);

  if (error) throw error;
  return data || [];
}

export async function updatePunchCard(
  punchCardId: string,
  progress: number,
  isCompleted: boolean
): Promise<PunchCard> {
  return apiCall(
    supabase
      .from('punch_cards')
      .update({
        current_progress: progress,
        is_completed: isCompleted,
        completed_at: isCompleted ? new Date().toISOString() : null,
      })
      .eq('id', punchCardId)
      .select()
      .single(),
    'Failed to update punch card'
  );
}

// ============================================================================
// Earned Rewards
// ============================================================================

export async function getUserEarnedRewards(userId: string): Promise<EarnedReward[]> {
  const { data, error } = await supabase
    .from('earned_rewards')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'available')
    .order('issued_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function redeemEarnedReward(rewardId: string): Promise<EarnedReward> {
  return apiCall(
    supabase
      .from('earned_rewards')
      .update({
        status: 'redeemed',
        redeemed_at: new Date().toISOString(),
      })
      .eq('id', rewardId)
      .select()
      .single(),
    'Failed to redeem reward'
  );
}

// ============================================================================
// Saved Coupons
// ============================================================================

export async function saveCoupon(userId: string, couponId: string): Promise<User> {
  const user = await getUserProfile(userId);
  const savedIds = new Set(user.saved_coupon_ids || []);
  savedIds.add(couponId);

  return updateUserProfile(userId, {
    saved_coupon_ids: Array.from(savedIds),
  });
}

export async function unsaveCoupon(userId: string, couponId: string): Promise<User> {
  const user = await getUserProfile(userId);
  const savedIds = new Set(user.saved_coupon_ids || []);
  savedIds.delete(couponId);

  return updateUserProfile(userId, {
    saved_coupon_ids: Array.from(savedIds),
  });
}

export async function getSavedCoupons(userId: string): Promise<Coupon[]> {
  const user = await getUserProfile(userId);
  if (!user.saved_coupon_ids || user.saved_coupon_ids.length === 0) {
    return [];
  }

  const { data, error } = await supabase
    .from('coupons')
    .select('*')
    .in('id', user.saved_coupon_ids);

  if (error) throw error;
  return data || [];
}

// ============================================================================
// Merchant Validation API (for staff/in-store redemption)
// ============================================================================

export async function validateRedemptionCode(
  redemptionCode: string,
  businessId: string
): Promise<{ valid: boolean; redemption?: Redemption; error?: string }> {
  try {
    const { data, error } = await supabase
      .from('redemptions')
      .select('*')
      .eq('redemption_code', redemptionCode)
      .eq('business_id', businessId)
      .single();

    if (error) {
      return { valid: false, error: 'Code not found' };
    }

    if (data.status === 'redeemed') {
      return { valid: false, error: 'Code already redeemed' };
    }

    return { valid: true, redemption: data };
  } catch (err) {
    return { valid: false, error: 'Validation failed' };
  }
}

// ============================================================================
// Merchant Portal APIs
// ============================================================================

// Coupon Management
export async function createMerchantCoupon(businessId: string, couponData: Partial<Coupon>) {
  return supabase
    .from('coupons')
    .insert({ ...couponData, business_id: businessId })
    .select()
    .single();
}

export async function updateMerchantCoupon(couponId: string, updates: Partial<Coupon>) {
  return supabase
    .from('coupons')
    .update(updates)
    .eq('id', couponId)
    .select()
    .single();
}

export async function deleteMerchantCoupon(couponId: string) {
  return supabase
    .from('coupons')
    .delete()
    .eq('id', couponId);
}

export async function getMerchantCoupons(businessId: string) {
  return supabase
    .from('coupons')
    .select('*')
    .eq('business_id', businessId);
}

// Analytics
export async function getMerchantAnalytics(businessId: string) {
  return supabase
    .from('merchant_analytics')
    .select('*')
    .eq('business_id', businessId)
    .single();
}

export async function getDailyRedemptions(businessId: string, days: number = 7) {
  const startDate = new Date(Date.now() - days * 86400000).toISOString();
  return supabase
    .from('redemptions')
    .select('*')
    .eq('business_id', businessId)
    .gte('created_at', startDate);
}

// Redemption Validation
export async function markRedemptionAsValidated(redemptionId: string, validatedBy: string) {
  return supabase
    .from('redemptions')
    .update({
      status: 'validated',
      merchant_validated_at: new Date().toISOString(),
      merchant_validated_by: validatedBy,
    })
    .eq('id', redemptionId);
}

// Review Management
export async function replyToReview(reviewId: string, reply: string) {
  return supabase
    .from('reviews')
    .update({ business_reply: reply })
    .eq('id', reviewId);
}

// Business Profile
export async function updateBusinessProfile(businessId: string, updates: Partial<Business>) {
  return supabase
    .from('businesses')
    .update(updates)
    .eq('id', businessId)
    .select()
    .single();
}

// ============================================================================
// Merchant Registration & Onboarding
// ============================================================================

export async function createBusiness(
  ownerId: string,
  businessData: {
    name: string;
    category: string;
    address: string;
    phone?: string;
    description?: string;
  }
): Promise<Business> {
  const businessId = `biz_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  return apiCall(
    supabase
      .from('businesses')
      .insert({
        id: businessId,
        name: businessData.name,
        category: businessData.category,
        address: businessData.address,
        phone: businessData.phone || null,
        description: businessData.description || null,
        owner_id: ownerId,
        deal_zone_id: 'default',
        is_verified: false,
      })
      .select()
      .single(),
    'Failed to create business'
  );
}

export async function updateUserRole(userId: string, role: 'customer' | 'merchant' | 'admin'): Promise<User> {
  return apiCall(
    supabase
      .from('users')
      .update({ role })
      .eq('id', userId)
      .select()
      .single(),
    'Failed to update user role'
  );
}

export async function createMerchantAnalytics(businessId: string) {
  const today = new Date().toISOString().split('T')[0];
  return supabase
    .from('merchant_analytics')
    .insert({
      business_id: businessId,
      date: today,
      total_redemptions: 0,
      total_amount_given: 0,
      active_campaigns: 0,
      views_count: 0,
      conversion_rate: 0,
      customer_count: 0,
    })
    .select()
    .single();
}

// ============================================================================
// Utility: Seed database with initial data (development only)
// ============================================================================

export async function seedDatabase() {
  // This function would be called during app setup to populate demo data
  // Implementation depends on environment and auth setup
  console.log('Database seeding not yet implemented');
}

// Core domain types for DealZone Stage 4 backend integration

export type UserRole = 'customer' | 'merchant' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  location?: { lat: number; lng: number };
  saved_coupon_ids: string[];
  role: UserRole;
  verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface Business {
  id: string;
  name: string;
  initials: string;
  color: string;
  bg: string;
  category: string;
  deal_zone_id: string;
  address: string;
  distance_miles: number;
  hours: BusinessHours[];
  is_verified: boolean;
  rating: number;
  review_count: number;
  description: string;
  owner_message?: string;
  created_at: string;
  updated_at: string;
}

export interface BusinessHours {
  day: string;
  open: string;
  close: string;
}

export interface Coupon {
  id: string;
  business_id: string;
  title: string;
  offer_type: 'percent' | 'bogo' | 'free_item' | 'fixed_amount';
  discount_value: string;
  description: string;
  category: string;
  start_date: string;
  expiry_date: string;
  valid_days: string[];
  valid_hours?: { start: string; end: string };
  remaining_qty?: number;
  total_qty?: number;
  per_customer_limit: number;
  minimum_purchase?: number;
  is_stackable: boolean;
  terms: string;
  is_tuesday_deal: boolean;
  is_live: boolean;
  status: 'active' | 'expired' | 'sold_out' | 'scheduled';
  amount_saved_estimate: number;
  why_reasons: string[];
  created_at: string;
  updated_at: string;
}

export interface Redemption {
  id: string;
  user_id: string;
  coupon_id: string;
  business_id: string;
  redemption_code: string;
  status: 'pending' | 'validated' | 'redeemed';
  redeemed_at?: string;
  amount_saved: number;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  business_id: string;
  coupon_id?: string;
  author_name: string;
  author_initials: string;
  author_color: string;
  rating: number;
  text: string;
  tags: string[];
  is_verified: boolean;
  submitted_at: string;
  helpful_votes: number;
  business_reply?: string;
  created_at: string;
  updated_at: string;
}

export interface DealZone {
  id: string;
  name: string;
  description: string;
  deal_zone_id: string;
  distance_miles: number;
  popularity: number;
  categories: string[];
  deal_count: number;
  business_count: number;
  coordinates?: { lat: number; lng: number };
  radius_meters?: number;
  created_at: string;
  updated_at: string;
}

export interface PunchCard {
  id: string;
  user_id: string;
  business_id: string;
  current_progress: number;
  threshold: number;
  reward_description: string;
  is_completed: boolean;
  completed_at?: string;
  created_at: string;
  updated_at: string;
}

export interface EarnedReward {
  id: string;
  user_id: string;
  business_id: string;
  source: 'feedback' | 'referral' | 'milestone';
  reward_type: 'bonus_punch' | 'return_coupon' | 'discount';
  description: string;
  redemption_code: string;
  issued_at: string;
  expires_at: string;
  redeemed_at?: string;
  status: 'available' | 'redeemed' | 'expired';
  created_at: string;
  updated_at: string;
}

export interface MerchantAnalytics {
  business_id: string;
  total_redemptions: number;
  total_amount_given: number;
  active_campaigns: number;
  views_this_week: number;
  redeems_this_week: number;
  conversion_rate: number;
  roi_estimate: number;
  top_performing_coupon: string;
  customer_count: number;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  error?: string;
  status: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  page_size: number;
  has_more: boolean;
}

// Error types
export interface AppError {
  type: 'expired' | 'already_redeemed' | 'sold_out' | 'network_error' | 'merchant_mismatch' | 'unauthorized' | 'not_found' | 'validation_error';
  title: string;
  message: string;
  icon: string;
}

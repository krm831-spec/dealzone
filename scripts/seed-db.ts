/**
 * Seed script for DealZone Supabase database
 * Run with: npm run seed:dev
 *
 * This script populates the database with demo data from App.jsx
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error(
    'Missing VITE_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables'
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const BUSINESSES = [
  {
    id: 'bab',
    name: 'Barrel & Bean Coffee',
    initials: 'B&B',
    color: '#6B4C2A',
    bg: '#F5E6D3',
    category: 'Coffee',
    deal_zone_id: 'vintage-park',
    address: '12340 Vintage Park Blvd, Houston TX',
    distance_miles: 0.3,
    hours: [
      { day: 'Mon', open: '7:00 AM', close: '9:00 PM' },
      { day: 'Tue', open: '7:00 AM', close: '9:00 PM' },
      { day: 'Wed', open: '7:00 AM', close: '9:00 PM' },
      { day: 'Thu', open: '7:00 AM', close: '9:00 PM' },
      { day: 'Fri', open: '7:00 AM', close: '9:00 PM' },
      { day: 'Sat', open: '8:00 AM', close: '8:00 PM' },
      { day: 'Sun', open: '9:00 AM', close: '6:00 PM' },
    ],
    is_verified: true,
    rating: 4.8,
    review_count: 342,
    description: 'Specialty coffee and fresh pastries in the heart of Vintage Park.',
    owner_message:
      "We're so excited to welcome new neighbors this week. Come say hi — your first visit is on us with DealZone!",
  },
  {
    id: 'vk',
    name: 'Verde Kitchen',
    initials: 'VK',
    color: '#2D6A4F',
    bg: '#D8F3DC',
    category: 'Healthy',
    deal_zone_id: 'utsa-area',
    address: '4500 N Loop 1604 W, San Antonio TX',
    distance_miles: 0.8,
    hours: [
      { day: 'Mon', open: '11:00 AM', close: '8:00 PM' },
      { day: 'Tue', open: '11:00 AM', close: '8:00 PM' },
      { day: 'Wed', open: '11:00 AM', close: '8:00 PM' },
      { day: 'Thu', open: '11:00 AM', close: '8:00 PM' },
      { day: 'Fri', open: '11:00 AM', close: '9:00 PM' },
      { day: 'Sat', open: '11:00 AM', close: '9:00 PM' },
      { day: 'Sun', open: '12:00 PM', close: '7:00 PM' },
    ],
    is_verified: true,
    rating: 4.6,
    review_count: 124,
    description: 'Fresh grain bowls, salads, and smoothies. Clean eating made easy.',
    owner_message:
      'Our menu changes seasonally. Ask about our weekly grain bowl special — not on the menu, just for regulars.',
  },
  {
    id: 'lss',
    name: 'Lone Star Slice',
    initials: 'LS',
    color: '#C2185B',
    bg: '#FCE4EC',
    category: 'Pizza',
    deal_zone_id: 'vintage-park',
    address: '5201 Bellaire Blvd, Houston TX',
    distance_miles: 0.5,
    hours: [
      { day: 'Mon', open: '11:00 AM', close: '10:00 PM' },
      { day: 'Tue', open: '11:00 AM', close: '10:00 PM' },
      { day: 'Wed', open: '11:00 AM', close: '10:00 PM' },
      { day: 'Thu', open: '11:00 AM', close: '10:00 PM' },
      { day: 'Fri', open: '11:00 AM', close: '11:00 PM' },
      { day: 'Sat', open: '11:00 AM', close: '11:00 PM' },
      { day: 'Sun', open: '12:00 PM', close: '9:00 PM' },
    ],
    is_verified: true,
    rating: 4.4,
    review_count: 89,
    description: 'Classic NY-style pizza with fresh ingredients.',
    owner_message: 'Thanks for your loyalty! Every slice is made fresh daily.',
  },
  {
    id: 'fit',
    name: 'FitnessPro Gym',
    initials: 'FP',
    color: '#1565C0',
    bg: '#E3F2FD',
    category: 'Fitness',
    deal_zone_id: 'vintage-park',
    address: '3200 Bellaire Blvd, Houston TX',
    distance_miles: 0.9,
    hours: [
      { day: 'Mon', open: '5:00 AM', close: '10:00 PM' },
      { day: 'Tue', open: '5:00 AM', close: '10:00 PM' },
      { day: 'Wed', open: '5:00 AM', close: '10:00 PM' },
      { day: 'Thu', open: '5:00 AM', close: '10:00 PM' },
      { day: 'Fri', open: '5:00 AM', close: '9:00 PM' },
      { day: 'Sat', open: '7:00 AM', close: '6:00 PM' },
      { day: 'Sun', open: '8:00 AM', close: '6:00 PM' },
    ],
    is_verified: true,
    rating: 3.2,
    review_count: 42,
    description: 'Modern gym with equipment and classes.',
    owner_message: 'New member? Ask about our welcome package!',
  },
  {
    id: 'style',
    name: 'Style & Cut Salon',
    initials: 'SC',
    color: '#A81B7D',
    bg: '#F8BBD0',
    category: 'Beauty',
    deal_zone_id: 'downtown',
    address: '789 Main St, Houston TX',
    distance_miles: 1.2,
    hours: [
      { day: 'Mon', open: 'Closed', close: 'Closed' },
      { day: 'Tue', open: '10:00 AM', close: '7:00 PM' },
      { day: 'Wed', open: '10:00 AM', close: '7:00 PM' },
      { day: 'Thu', open: '10:00 AM', close: '7:00 PM' },
      { day: 'Fri', open: '9:00 AM', close: '8:00 PM' },
      { day: 'Sat', open: '9:00 AM', close: '6:00 PM' },
      { day: 'Sun', open: 'Closed', close: 'Closed' },
    ],
    is_verified: false,
    rating: 3.5,
    review_count: 67,
    description: 'Hair, makeup, and beauty services.',
    owner_message: null,
  },
  {
    id: 'market',
    name: "Farmer's Market Stand",
    initials: 'FM',
    color: '#558B2F',
    bg: '#E8F5E9',
    category: 'Grocery',
    deal_zone_id: 'downtown',
    address: '222 Park Ave, Houston TX',
    distance_miles: 1.5,
    hours: [
      { day: 'Mon', open: 'Closed', close: 'Closed' },
      { day: 'Tue', open: 'Closed', close: 'Closed' },
      { day: 'Wed', open: '9:00 AM', close: '3:00 PM' },
      { day: 'Thu', open: '9:00 AM', close: '3:00 PM' },
      { day: 'Fri', open: '9:00 AM', close: '5:00 PM' },
      { day: 'Sat', open: '8:00 AM', close: '4:00 PM' },
      { day: 'Sun', open: 'Closed', close: 'Closed' },
    ],
    is_verified: true,
    rating: 4.9,
    review_count: 156,
    description: 'Fresh, local produce and organic goods.',
    owner_message: 'Closed today? Visit us Wed-Sat for fresh picks!',
  },
];

const COUPONS = [
  {
    id: 'bab-20off',
    business_id: 'bab',
    title: '20% Off Any Drink',
    offer_type: 'percent',
    discount_value: '20% OFF',
    description:
      'Get 20% off any drink. Valid in-store only. One per customer. Cannot be combined with other offers.',
    category: 'Coffee',
    start_date: '2026-07-01',
    expiry_date: '2026-08-30',
    valid_days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    valid_hours: { start: '2:00 PM', end: '5:00 PM' },
    remaining_qty: null,
    total_qty: null,
    per_customer_limit: 1,
    minimum_purchase: null,
    is_stackable: false,
    terms:
      'Valid Mon–Fri 2–5 PM only. One per customer per day. Cannot be combined with other offers or rewards. In-store only.',
    is_tuesday_deal: false,
    is_live: true,
    status: 'active',
    amount_saved_estimate: 1.6,
    why_reasons: ['Near your selected Deal Zone', 'Matches Coffee you viewed', 'New this week'],
  },
  {
    id: 'vk-bogo',
    business_id: 'vk',
    title: 'Buy 1 Get 1 Grain Bowls',
    offer_type: 'bogo',
    discount_value: 'BOGO',
    description: 'Buy any grain bowl, get one free. Today only, 11 AM–3 PM.',
    category: 'Healthy',
    start_date: '2026-07-16',
    expiry_date: '2026-08-31',
    valid_days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    valid_hours: { start: '11:00 AM', end: '3:00 PM' },
    remaining_qty: 8,
    total_qty: 20,
    per_customer_limit: 1,
    minimum_purchase: null,
    is_stackable: false,
    terms: 'One per customer. Grain bowls only. Equal or lesser value item is free. Cannot be combined.',
    is_tuesday_deal: false,
    is_live: true,
    status: 'active',
    amount_saved_estimate: 12.0,
    why_reasons: ['Live deal — ends today', 'Near your selected Deal Zone', 'High-value offer this week'],
  },
  {
    id: 'fit-trial',
    business_id: 'fit',
    title: '7-Day Free Trial',
    offer_type: 'freeItem',
    discount_value: 'FREE',
    description: 'Start your fitness journey with a free week. No commitment required.',
    category: 'Fitness',
    start_date: '2026-07-16',
    expiry_date: '2026-09-30',
    valid_days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    valid_hours: null,
    remaining_qty: 5,
    total_qty: 15,
    per_customer_limit: 1,
    minimum_purchase: null,
    is_stackable: false,
    terms: 'New members only. Valid once per person.',
    is_tuesday_deal: false,
    is_live: true,
    status: 'active',
    amount_saved_estimate: 25.0,
    why_reasons: ['Only 5 left', 'High-value offer', 'Popular this week'],
  },
  {
    id: 'style-haircut',
    business_id: 'style',
    title: 'Haircut + Style Bundle',
    offer_type: 'percent',
    discount_value: '$15 OFF',
    description: 'Any haircut and styling service. First-time customers welcome.',
    category: 'Beauty',
    start_date: '2026-07-16',
    expiry_date: '2026-08-31',
    valid_days: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    valid_hours: null,
    remaining_qty: 2,
    total_qty: 25,
    per_customer_limit: 1,
    minimum_purchase: null,
    is_stackable: false,
    terms: 'Valid Tue-Sat. Must be booked 24 hours in advance.',
    is_tuesday_deal: false,
    is_live: true,
    status: 'active',
    amount_saved_estimate: 15.0,
    why_reasons: ['Only 2 spots left', 'Closing soon (expires Aug 31)', 'New business'],
  },
  {
    id: 'market-organic',
    business_id: 'market',
    title: '$10 Off Organic Bundle',
    offer_type: 'percent',
    discount_value: '$10 OFF',
    description: 'Any $30+ organic produce bundle. Farmers market hours only.',
    category: 'Grocery',
    start_date: '2026-07-16',
    expiry_date: '2026-07-31',
    valid_days: ['Wed', 'Thu', 'Fri', 'Sat'],
    valid_hours: { start: '8:00 AM', end: '2:00 PM' },
    remaining_qty: null,
    total_qty: null,
    per_customer_limit: 1,
    minimum_purchase: 30,
    is_stackable: false,
    terms: 'Min $30 purchase. Wed-Sat, 8 AM-2 PM only.',
    is_tuesday_deal: false,
    is_live: false,
    status: 'active',
    amount_saved_estimate: 10.0,
    why_reasons: ['Limited hours (Wed-Sat 8 AM-2 PM)', 'Near your location', 'Organic produce'],
  },
  {
    id: 'lss-limited',
    business_id: 'lss',
    title: 'Free Garlic Knot',
    offer_type: 'freeItem',
    discount_value: 'FREE',
    description: 'One free garlic knot with any pizza purchase.',
    category: 'Pizza',
    start_date: '2026-07-16',
    expiry_date: '2026-07-22',
    valid_days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    valid_hours: null,
    remaining_qty: 0,
    total_qty: 20,
    per_customer_limit: 1,
    minimum_purchase: null,
    is_stackable: false,
    terms: 'While supplies last. One per customer.',
    is_tuesday_deal: false,
    is_live: true,
    status: 'active',
    amount_saved_estimate: 2.5,
    why_reasons: ['Sold out today', 'Popular offer', 'Valid through Wed'],
  },
];

const ZONES = [
  {
    id: 'vintage-park',
    name: 'Vintage Park',
    description: 'Upscale shopping & dining district',
    deal_count: 8,
    business_count: 3,
    distance_miles: 0.3,
    popularity: 92,
    categories: ['Coffee', 'Pizza', 'Fitness'],
  },
  {
    id: 'downtown',
    name: 'Downtown',
    description: 'Historic center with diverse restaurants',
    deal_count: 12,
    business_count: 6,
    distance_miles: 1.8,
    popularity: 78,
    categories: ['Dining', 'Beauty', 'Grocery'],
  },
  {
    id: 'midtown',
    name: 'Midtown',
    description: 'Trendy cafes and creative spaces',
    deal_count: 6,
    business_count: 4,
    distance_miles: 2.1,
    popularity: 85,
    categories: ['Coffee', 'Creative'],
  },
  {
    id: 'uptown',
    name: 'Uptown',
    description: 'Premium shopping and services',
    deal_count: 4,
    business_count: 2,
    distance_miles: 3.2,
    popularity: 68,
    categories: ['Beauty', 'Fitness'],
  },
  {
    id: 'waterfront',
    name: 'Waterfront',
    description: 'Casual dining with river views',
    deal_count: 5,
    business_count: 3,
    distance_miles: 2.5,
    popularity: 71,
    categories: ['Dining', 'Coffee'],
  },
];

async function seedDatabase() {
  console.log('🌱 Starting database seed...\n');

  try {
    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await supabase.from('coupons').delete().neq('id', '');
    await supabase.from('businesses').delete().neq('id', '');
    await supabase.from('zones').delete().neq('id', '');

    // Seed businesses
    console.log('📦 Seeding businesses...');
    const { error: bizError } = await supabase.from('businesses').insert(BUSINESSES);
    if (bizError) throw bizError;
    console.log(`   ✓ ${BUSINESSES.length} businesses inserted\n`);

    // Seed coupons
    console.log('📦 Seeding coupons...');
    const { error: couponError } = await supabase.from('coupons').insert(COUPONS);
    if (couponError) throw couponError;
    console.log(`   ✓ ${COUPONS.length} coupons inserted\n`);

    // Seed zones
    console.log('📦 Seeding zones...');
    const { error: zoneError } = await supabase.from('zones').insert(ZONES);
    if (zoneError) throw zoneError;
    console.log(`   ✓ ${ZONES.length} zones inserted\n`);

    console.log('✅ Database seeding complete!\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedDatabase();

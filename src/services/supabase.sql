-- DealZone Stage 4 Supabase Schema
-- Run this script to set up the database

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  avatar_url TEXT,
  location POINT,
  saved_coupon_ids TEXT[] DEFAULT '{}',
  role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'merchant', 'admin')),
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Businesses table
CREATE TABLE IF NOT EXISTS businesses (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  initials TEXT,
  color TEXT,
  bg TEXT,
  category TEXT NOT NULL,
  deal_zone_id TEXT NOT NULL,
  address TEXT NOT NULL,
  distance_miles DECIMAL(5,2),
  hours JSONB,
  is_verified BOOLEAN DEFAULT FALSE,
  rating DECIMAL(3,1),
  review_count INTEGER DEFAULT 0,
  description TEXT,
  owner_message TEXT,
  owner_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Coupons table
CREATE TABLE IF NOT EXISTS coupons (
  id TEXT PRIMARY KEY,
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  offer_type TEXT CHECK (offer_type IN ('percent', 'bogo', 'free_item', 'fixed_amount')),
  discount_value TEXT NOT NULL,
  description TEXT,
  category TEXT,
  start_date DATE,
  expiry_date DATE NOT NULL,
  valid_days TEXT[] DEFAULT '{}',
  valid_hours JSONB,
  remaining_qty INTEGER,
  total_qty INTEGER,
  per_customer_limit INTEGER DEFAULT 1,
  minimum_purchase DECIMAL(10,2),
  is_stackable BOOLEAN DEFAULT FALSE,
  terms TEXT,
  is_tuesday_deal BOOLEAN DEFAULT FALSE,
  is_live BOOLEAN DEFAULT FALSE,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'expired', 'sold_out', 'scheduled')),
  amount_saved_estimate DECIMAL(10,2),
  why_reasons TEXT[] DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Redemptions table
CREATE TABLE IF NOT EXISTS redemptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  coupon_id TEXT NOT NULL REFERENCES coupons(id) ON DELETE CASCADE,
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  redemption_code TEXT UNIQUE NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'validated', 'redeemed')),
  redeemed_at TIMESTAMP,
  amount_saved DECIMAL(10,2) NOT NULL,
  merchant_validated_at TIMESTAMP,
  merchant_validated_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  coupon_id TEXT REFERENCES coupons(id) ON DELETE SET NULL,
  author_name TEXT NOT NULL,
  author_initials TEXT,
  author_color TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  text TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  is_verified BOOLEAN DEFAULT FALSE,
  helpful_votes INTEGER DEFAULT 0,
  business_reply TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Zones table
CREATE TABLE IF NOT EXISTS zones (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  deal_zone_id TEXT,
  distance_miles DECIMAL(5,2),
  popularity INTEGER CHECK (popularity >= 0 AND popularity <= 100),
  categories TEXT[] DEFAULT '{}',
  deal_count INTEGER DEFAULT 0,
  business_count INTEGER DEFAULT 0,
  coordinates POINT,
  radius_meters INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Punch Cards table
CREATE TABLE IF NOT EXISTS punch_cards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  current_progress INTEGER DEFAULT 0,
  threshold INTEGER NOT NULL,
  reward_description TEXT NOT NULL,
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Earned Rewards table
CREATE TABLE IF NOT EXISTS earned_rewards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  source TEXT CHECK (source IN ('feedback', 'referral', 'milestone')),
  reward_type TEXT CHECK (reward_type IN ('bonus_punch', 'return_coupon', 'discount')),
  description TEXT NOT NULL,
  redemption_code TEXT UNIQUE NOT NULL,
  issued_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP NOT NULL,
  redeemed_at TIMESTAMP,
  status TEXT DEFAULT 'available' CHECK (status IN ('available', 'redeemed', 'expired')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Merchant Analytics table
CREATE TABLE IF NOT EXISTS merchant_analytics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_id TEXT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  total_redemptions INTEGER DEFAULT 0,
  total_amount_given DECIMAL(10,2) DEFAULT 0,
  active_campaigns INTEGER DEFAULT 0,
  views_count INTEGER DEFAULT 0,
  conversion_rate DECIMAL(5,2) DEFAULT 0,
  customer_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(business_id, date)
);

-- Create indexes for common queries
CREATE INDEX idx_coupons_business_id ON coupons(business_id);
CREATE INDEX idx_coupons_expiry_date ON coupons(expiry_date);
CREATE INDEX idx_coupons_status ON coupons(status);
CREATE INDEX idx_redemptions_user_id ON redemptions(user_id);
CREATE INDEX idx_redemptions_coupon_id ON redemptions(coupon_id);
CREATE INDEX idx_redemptions_status ON redemptions(status);
CREATE INDEX idx_reviews_business_id ON reviews(business_id);
CREATE INDEX idx_reviews_user_id ON reviews(user_id);
CREATE INDEX idx_punch_cards_user_id ON punch_cards(user_id);
CREATE INDEX idx_earned_rewards_user_id ON earned_rewards(user_id);
CREATE INDEX idx_earned_rewards_status ON earned_rewards(status);
CREATE INDEX idx_businesses_deal_zone_id ON businesses(deal_zone_id);
CREATE INDEX idx_locations ON users USING GIST (location);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE redemptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE punch_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE earned_rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE merchant_analytics ENABLE ROW LEVEL SECURITY;

-- RLS Policies: Users can only see their own data
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- RLS Policies: Coupons are publicly readable
CREATE POLICY "Coupons are publicly readable" ON coupons
  FOR SELECT USING (TRUE);

-- RLS Policies: Reviews are publicly readable
CREATE POLICY "Reviews are publicly readable" ON reviews
  FOR SELECT USING (TRUE);

CREATE POLICY "Users can create reviews" ON reviews
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies: Redemptions - users can only see their own
CREATE POLICY "Users can view own redemptions" ON redemptions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create redemptions" ON redemptions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies: Merchants can manage their own coupons
CREATE POLICY "Merchants can manage own coupons" ON coupons
  FOR ALL USING (
    business_id IN (SELECT id FROM businesses WHERE owner_id = auth.uid())
  )
  WITH CHECK (
    business_id IN (SELECT id FROM businesses WHERE owner_id = auth.uid())
  );

-- RLS Policies: Merchants can view redemptions for their coupons
CREATE POLICY "Merchants can view own redemptions" ON redemptions
  FOR SELECT USING (
    coupon_id IN (
      SELECT id FROM coupons
      WHERE business_id IN (SELECT id FROM businesses WHERE owner_id = auth.uid())
    )
  );

-- RLS Policies: Merchants can update redemption status for their coupons
CREATE POLICY "Merchants can validate own redemptions" ON redemptions
  FOR UPDATE USING (
    coupon_id IN (
      SELECT id FROM coupons
      WHERE business_id IN (SELECT id FROM businesses WHERE owner_id = auth.uid())
    )
  )
  WITH CHECK (
    coupon_id IN (
      SELECT id FROM coupons
      WHERE business_id IN (SELECT id FROM businesses WHERE owner_id = auth.uid())
    )
  );

-- RLS Policies: Merchants can view reviews for their businesses
CREATE POLICY "Merchants can view own reviews" ON reviews
  FOR SELECT USING (
    business_id IN (SELECT id FROM businesses WHERE owner_id = auth.uid())
  );

-- RLS Policies: Merchants can reply to reviews for their businesses
CREATE POLICY "Merchants can reply to own reviews" ON reviews
  FOR UPDATE USING (
    business_id IN (SELECT id FROM businesses WHERE owner_id = auth.uid())
  )
  WITH CHECK (
    business_id IN (SELECT id FROM businesses WHERE owner_id = auth.uid())
  );

-- RLS Policies: Merchants can update their business profile
CREATE POLICY "Merchants can update own business" ON businesses
  FOR UPDATE USING (owner_id = auth.uid())
  WITH CHECK (owner_id = auth.uid());

-- RLS Policies: Merchant staff can view their analytics
CREATE POLICY "Merchants can view own analytics" ON merchant_analytics
  FOR SELECT USING (
    auth.uid() IN (
      SELECT owner_id FROM businesses WHERE id = business_id
    )
  );

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to all tables with updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_businesses_updated_at BEFORE UPDATE ON businesses
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_coupons_updated_at BEFORE UPDATE ON coupons
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_redemptions_updated_at BEFORE UPDATE ON redemptions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_punch_cards_updated_at BEFORE UPDATE ON punch_cards
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_earned_rewards_updated_at BEFORE UPDATE ON earned_rewards
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

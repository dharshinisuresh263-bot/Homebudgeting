-- =====================================================
-- SMART SHOPPING ASSISTANT - SUPABASE DATABASE SCHEMA
-- =====================================================
-- Run this SQL in your Supabase SQL Editor to create all tables

-- 1. USERS TABLE
CREATE TABLE IF NOT EXISTS users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(100) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    monthly_budget DECIMAL(10,2) DEFAULT 10000,
    family_size INTEGER DEFAULT 2,
    cards TEXT[] DEFAULT '{}',
    preferred_platforms TEXT[] DEFAULT '{}',
    preferred_brands TEXT[] DEFAULT '{}',
    dietary_restrictions TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. PURCHASES TABLE
CREATE TABLE IF NOT EXISTS purchases (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    platform VARCHAR(50) NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    purchase_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. PURCHASE ITEMS TABLE
CREATE TABLE IF NOT EXISTS purchase_items (
    id SERIAL PRIMARY KEY,
    purchase_id INTEGER REFERENCES purchases(id) ON DELETE CASCADE,
    item_name VARCHAR(255) NOT NULL,
    brand VARCHAR(100),
    category VARCHAR(100),
    price DECIMAL(10,2) NOT NULL,
    quantity INTEGER DEFAULT 1,
    unit VARCHAR(20) DEFAULT 'pcs'
);

-- 4. INVENTORY TABLE
CREATE TABLE IF NOT EXISTS inventory (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    item_name VARCHAR(255) NOT NULL,
    quantity DECIMAL(10,2) NOT NULL,
    remaining DECIMAL(10,2) NOT NULL,
    unit VARCHAR(20) DEFAULT 'pcs',
    purchase_date DATE,
    expiry_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. PREDICTIONS TABLE (for AI learning)
CREATE TABLE IF NOT EXISTS predictions (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    item_name VARCHAR(255) NOT NULL,
    avg_quantity DECIMAL(10,2),
    unit VARCHAR(20),
    last_purchase DATE,
    purchase_frequency INTEGER, -- days between purchases
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, item_name)
);

-- 6. FEEDBACK TABLE (for system learning)
CREATE TABLE IF NOT EXISTS feedback (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    purchase_id INTEGER REFERENCES purchases(id),
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    useful_prediction BOOLEAN,
    comments TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- INDEXES FOR BETTER PERFORMANCE
-- =====================================================
CREATE INDEX IF NOT EXISTS idx_purchases_user_id ON purchases(user_id);
CREATE INDEX IF NOT EXISTS idx_purchases_date ON purchases(purchase_date);
CREATE INDEX IF NOT EXISTS idx_purchase_items_purchase_id ON purchase_items(purchase_id);
CREATE INDEX IF NOT EXISTS idx_inventory_user_id ON inventory(user_id);
CREATE INDEX IF NOT EXISTS idx_inventory_expiry ON inventory(expiry_date);
CREATE INDEX IF NOT EXISTS idx_predictions_user_id ON predictions(user_id);

-- =====================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================
-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchase_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- Drop existing policies first (to avoid "already exists" error)
DROP POLICY IF EXISTS "Users can view own data" ON users;
DROP POLICY IF EXISTS "Users can update own data" ON users;
DROP POLICY IF EXISTS "Users can insert own data" ON users;
DROP POLICY IF EXISTS "Users can view own purchases" ON purchases;
DROP POLICY IF EXISTS "Users can view own purchase items" ON purchase_items;
DROP POLICY IF EXISTS "Users can manage own inventory" ON inventory;
DROP POLICY IF EXISTS "Users can view own predictions" ON predictions;
DROP POLICY IF EXISTS "Users can manage own feedback" ON feedback;
DROP POLICY IF EXISTS "Allow all for users" ON users;
DROP POLICY IF EXISTS "Allow all for purchases" ON purchases;
DROP POLICY IF EXISTS "Allow all for purchase_items" ON purchase_items;
DROP POLICY IF EXISTS "Allow all for inventory" ON inventory;
DROP POLICY IF EXISTS "Allow all for predictions" ON predictions;
DROP POLICY IF EXISTS "Allow all for feedback" ON feedback;

-- Since we're using our own JWT auth (not Supabase Auth), 
-- we need to allow access via service role or disable RLS for now
-- Option: Allow all operations (since auth is handled by our server)
CREATE POLICY "Allow all for users" ON users FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for purchases" ON purchases FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for purchase_items" ON purchase_items FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for inventory" ON inventory FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for predictions" ON predictions FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for feedback" ON feedback FOR ALL USING (true) WITH CHECK (true);

-- =====================================================
-- SAMPLE DATA (Optional - for testing)
-- =====================================================
-- Uncomment and run after creating a test user

/*
-- Insert sample inventory for testing
INSERT INTO inventory (user_id, item_name, quantity, remaining, unit, purchase_date, expiry_date)
SELECT id, 'Rice', 5, 3, 'kg', '2026-02-20', '2026-08-20' FROM users WHERE email = 'test@example.com';

INSERT INTO inventory (user_id, item_name, quantity, remaining, unit, purchase_date, expiry_date)
SELECT id, 'Milk', 2, 1, 'L', '2026-03-01', '2026-03-08' FROM users WHERE email = 'test@example.com';

-- Insert sample predictions
INSERT INTO predictions (user_id, item_name, avg_quantity, unit, last_purchase, purchase_frequency)
SELECT id, 'milk', 8, 'L', '2026-03-01', 3 FROM users WHERE email = 'test@example.com';

INSERT INTO predictions (user_id, item_name, avg_quantity, unit, last_purchase, purchase_frequency)
SELECT id, 'bread', 4, 'packs', '2026-03-02', 7 FROM users WHERE email = 'test@example.com';
*/

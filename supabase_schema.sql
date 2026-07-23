-- =========================================================================
-- Studio Instrument & Equipment Management - Supabase Database Schema
-- Run this script in your Supabase SQL Editor (https://app.supabase.com)
-- =========================================================================

-- 1. Create Instruments / Master Inventory Table
CREATE TABLE IF NOT EXISTS instruments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    asset_id TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Accessory',
    department TEXT NOT NULL DEFAULT 'Production',
    condition TEXT NOT NULL DEFAULT 'Good', -- 'Good', 'Needs Repair', 'Under repair'
    status TEXT NOT NULL DEFAULT 'Available', -- 'Available', 'Checked Out', 'Under repair', 'Inactive'
    note TEXT DEFAULT '',
    assigned_to TEXT DEFAULT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Staff Users Table
CREATE TABLE IF NOT EXISTS staff_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL DEFAULT 'user', -- 'user' (Shoot Crew) or 'admin' (Studio Manager)
    department TEXT DEFAULT 'Production',
    phone TEXT DEFAULT '',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Checkout & Checkin Log Table
CREATE TABLE IF NOT EXISTS checkout_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_name TEXT NOT NULL,
    user_email TEXT,
    location_purpose TEXT NOT NULL, -- Shoot location / Client project
    out_time TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT timezone('utc'::text, now()),
    expected_in_time TIMESTAMP WITH TIME ZONE NOT NULL,
    actual_in_time TIMESTAMP WITH TIME ZONE DEFAULT NULL,
    status TEXT NOT NULL DEFAULT 'ACTIVE', -- 'ACTIVE' (Out), 'RETURNED' (In), 'OVERDUE'
    items JSONB NOT NULL DEFAULT '[]'::jsonb, -- Array of checked out equipment details
    return_notes TEXT DEFAULT '',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Enable Row Level Security (RLS) & Policies (Re-run safe)
ALTER TABLE instruments ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE checkout_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow anonymous read access on instruments" ON instruments;
DROP POLICY IF EXISTS "Allow anonymous insert/update on instruments" ON instruments;
CREATE POLICY "Allow anonymous read access on instruments" ON instruments FOR SELECT USING (true);
CREATE POLICY "Allow anonymous insert/update on instruments" ON instruments FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow anonymous read access on staff_users" ON staff_users;
DROP POLICY IF EXISTS "Allow anonymous insert/update on staff_users" ON staff_users;
CREATE POLICY "Allow anonymous read access on staff_users" ON staff_users FOR SELECT USING (true);
CREATE POLICY "Allow anonymous insert/update on staff_users" ON staff_users FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow anonymous read access on checkout_logs" ON checkout_logs;
DROP POLICY IF EXISTS "Allow anonymous insert/update on checkout_logs" ON checkout_logs;
CREATE POLICY "Allow anonymous read access on checkout_logs" ON checkout_logs FOR SELECT USING (true);
CREATE POLICY "Allow anonymous insert/update on checkout_logs" ON checkout_logs FOR ALL USING (true);


-- 6. Initial Seed Data (Master Equipment Inventory from Google Sheet)
INSERT INTO instruments (asset_id, name, category, department, condition, status) VALUES
('AST-001', 'Sony camcorder 4k_PXWZ90_7006034', 'Camera', 'Production', 'Good', 'Available'),
('AST-002', 'Sony camcorder 4k_battery_digitech', 'Accessory', 'Production', 'Good', 'Available'),
('AST-003', 'Sony camcorder 4k_battery_sony_20180928WBA', 'Accessory', 'Production', 'Good', 'Available'),
('AST-004', 'Sony camcorder 4k_charger_WIRE', 'Accessory', 'Production', 'Good', 'Available'),
('AST-005', 'Sony Alpha M4_LENS_50MM_1.8_2643282', 'Lens', 'Production', 'Good', 'Available'),
('AST-006', 'Sony Alpha M4_BODY_8509158', 'Camera', 'Production', 'Good', 'Available'),
('AST-007', 'Sony alpha M4 DC CONNECTOR', 'Accessory', 'Production', 'Good', 'Available'),
('AST-008', 'Sony Alpha M4_BATTERY_2025AAAWHB', 'Accessory', 'Production', 'Good', 'Available'),
('AST-009', 'Sony Alpha M4_BATTERY_20250803WHB', 'Accessory', 'Production', 'Good', 'Available'),
('AST-010', 'Sony Alpha M4_CHARGER_25105PA1018082', 'Accessory', 'Production', 'Good', 'Available'),
('AST-011', 'OSMO', 'Camera', 'Production', 'Good', 'Available'),
('AST-012', 'IPHONE_15PRO_1tb', 'Camera', 'Production', 'Good', 'Available'),
('AST-013', 'IPHONE_16PRO_256gb', 'Camera', 'Production', 'Good', 'Available'),
('AST-014', 'Lexsar professional_v30_256gb_l123898c0911731256b03250', 'Card', 'Production', 'Good', 'Available'),
('AST-015', 'Lensar professional_silver_OSMO_sdcard_256GB', 'Card', 'Production', 'Good', 'Available'),
('AST-016', 'Sony camcorder 4k_PRO GRADE Memory Card_64gb', 'Card', 'Production', 'Good', 'Available'),
('AST-017', 'Heavy Tripod_SONY M4', 'Tripod', 'Production', 'Under repair', 'Under repair'),
('AST-018', 'Heavy Tripod_Sony Camcorder', 'Tripod', 'Production', 'Under repair', 'Under repair'),
('AST-019', 'Heavy Tripod_teleprompter', 'Tripod', 'Production', 'Good', 'Available'),
('AST-020', 'camera bag_sony camcorder(1)', 'Accessory', 'Production', 'Good', 'Available'),
('AST-021', 'camera bag_sony camcorder(2)', 'Accessory', 'Production', 'Good', 'Available'),
('AST-022', 'camera bag_Sony Alpha M4', 'Accessory', 'Production', 'Good', 'Available'),
('AST-023', 'samsung meomerycard_128gb_white color', 'Card', 'Production', 'Inactive', 'Inactive'),
('AST-024', 'sandisk memoery card_128 gb_redblack color', 'Card', 'Production', 'Inactive', 'Inactive'),
('AST-025', 'snoot_with_20 plates', 'Lights', 'Production', 'Good', 'Available'),
('AST-026', 'reflector', 'Accessory', 'Production', 'Good', 'Available'),
('AST-027', 'digitech tripod', 'Tripod', 'Production', 'Good', 'Available'),
('AST-028', 'digitech mic', 'Mic', 'Production', 'Good', 'Available'),
('AST-029', 'Holyland mic_reciever_transmitter_mobile and camera_eptoepcable(1)', 'Mic', 'Production', 'Good', 'Available'),
('AST-030', 'Holyland mic_reciever_transmitter_mobile and camera_eptoepcable(2)', 'Mic', 'Production', 'Good', 'Available'),
('AST-031', 'wipro rgb tube light(1)', 'Lights', 'Production', 'Good', 'Available'),
('AST-032', 'wipro rgb tube light(2)', 'Lights', 'Production', 'Good', 'Available'),
('AST-033', 'stand for wipro rgb (1)', 'Stand', 'Production', 'Good', 'Available'),
('AST-034', 'stand for wipro rgb (2)', 'Stand', 'Production', 'Good', 'Available'),
('AST-035', 'lc with cover (1)', 'Lights', 'Production', 'Good', 'Available'),
('AST-036', 'lc with cover (2)', 'Lights', 'Production', 'Good', 'Available'),
('AST-037', 'godox 200bi with honey comb(1) 85mm', 'Lights', 'Production', 'Good', 'Available'),
('AST-038', 'godox 200bi with honey comb(2) 85mm', 'Lights', 'Production', 'Good', 'Available'),
('AST-039', 'light stand for godox soft box (1)', 'Stand', 'Production', 'Good', 'Available'),
('AST-040', 'light stand for godox soft box (2)', 'Stand', 'Production', 'Good', 'Available'),
('AST-041', 'simpex 400bi with honey comb(1) 85mm', 'Lights', 'Production', 'Good', 'Available'),
('AST-042', 'simpex 400bi with honey comb(2) 85mm', 'Lights', 'Production', 'Good', 'Available'),
('AST-043', 'light stand for godox soft box (3)', 'Stand', 'Production', 'Good', 'Available'),
('AST-044', 'light stand for godox soft box (4)', 'Stand', 'Production', 'Good', 'Available'),
('AST-045', 'lc stand (1) stand_digitech', 'Stand', 'Production', 'Good', 'Available'),
('AST-046', 'lc stand (2) stand_digitech', 'Stand', 'Production', 'Good', 'Available'),
('AST-047', 'light stand for ring light', 'Stand', 'Production', 'Good', 'Available'),
('AST-048', 'light stand A', 'Stand', 'Production', 'Good', 'Available'),
('AST-049', 'light stand B', 'Stand', 'Production', 'Good', 'Available'),
('AST-050', 'ring light', 'Lights', 'Production', 'Good', 'Available')
ON CONFLICT (asset_id) DO NOTHING;


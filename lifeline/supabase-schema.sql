-- LifeLine Supabase Database Schema
-- Paste this script into the Supabase SQL Editor to initialize your database structure.

-- 1. Donors table
CREATE TABLE donors (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    blood_group TEXT NOT NULL,
    lat NUMERIC NOT NULL,
    lng NUMERIC NOT NULL,
    location_label TEXT NOT NULL,
    available BOOLEAN NOT NULL DEFAULT true,
    reliability_score NUMERIC NOT NULL DEFAULT 0.75,
    last_donation_date TEXT NOT NULL
);

-- 2. Bank Inventory table
CREATE TABLE bank_inventory (
    id TEXT PRIMARY KEY,
    bank_id TEXT NOT NULL,
    bank_name TEXT NOT NULL,
    blood_group TEXT NOT NULL,
    lat NUMERIC NOT NULL,
    lng NUMERIC NOT NULL,
    location_label TEXT NOT NULL,
    units_available INTEGER NOT NULL DEFAULT 0,
    expiry_date TEXT NOT NULL -- ISO date/text
);

-- 3. Requests table
CREATE TABLE requests (
    id TEXT PRIMARY KEY,
    hospital_name TEXT NOT NULL,
    blood_group TEXT NOT NULL,
    units_needed INTEGER NOT NULL DEFAULT 1,
    urgency TEXT NOT NULL,
    lat NUMERIC NOT NULL,
    lng NUMERIC NOT NULL,
    location_label TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open',
    created_at TEXT NOT NULL
);

-- 4. Matches table (optional audit / linkage table if needed)
CREATE TABLE matches (
    id TEXT PRIMARY KEY,
    request_id TEXT NOT NULL REFERENCES requests(id) ON DELETE CASCADE,
    source_type TEXT NOT NULL, -- 'donor' or 'bank'
    source_id TEXT NOT NULL,
    source_name TEXT NOT NULL,
    score NUMERIC NOT NULL,
    status TEXT NOT NULL DEFAULT 'offered', -- 'offered', 'confirmed', 'released'
    confirmed_at TEXT
);

-- Enable Row Level Security (RLS) optionally. For hackathon simplicity, we can let anyone read/write or add standard RLS policies.
-- Let's bypass RLS restrictions or enable public access policies so client-side fetching works.
ALTER TABLE donors ENABLE ROW LEVEL SECURITY;
ALTER TABLE bank_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read-write for donors" ON donors FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read-write for bank_inventory" ON bank_inventory FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read-write for requests" ON requests FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read-write for matches" ON matches FOR ALL USING (true) WITH CHECK (true);

-- Next apply migrations/001_authoritative_store.sql.

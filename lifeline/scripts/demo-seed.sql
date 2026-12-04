-- Run only against an isolated demo database.
-- Seed Hardcoded Data
INSERT INTO donors (id, name, phone, blood_group, lat, lng, location_label, available, reliability_score, last_donation_date) VALUES
('d1', 'Rahul Verma', '9876500001', 'O-', 28.6139, 77.209, 'Connaught Place', true, 0.9, '2026-05-10'),
('d2', 'Priya Nair', '9876500002', 'A+', 28.5355, 77.391, 'Noida Sector 62', true, 0.6, '2026-03-20'),
('d3', 'Aman Gupta', '9876500003', 'B+', 28.4595, 77.0266, 'Gurugram Sector 29', true, 0.4, '2026-01-15'),
('d4', 'Sneha Kapoor', '9876500004', 'O+', 28.7041, 77.1025, 'Rohini', true, 0.85, '2026-06-01'),
('d5', 'Karan Malhotra', '9876500005', 'AB+', 28.6304, 77.2177, 'Lajpat Nagar', false, 0.95, '2026-04-11');

INSERT INTO bank_inventory (id, bank_id, bank_name, blood_group, lat, lng, location_label, units_available, expiry_date) VALUES
('b1', 'bank1', 'Red Cross Blood Bank, Delhi', 'O-', 28.6129, 77.2295, 'Delhi', 4, '2026-08-22'),
('b2', 'bank1', 'Red Cross Blood Bank, Delhi', 'A+', 28.6129, 77.2295, 'Delhi', 10, '2026-09-30'),
('b3', 'bank2', 'Apollo Blood Bank, Noida', 'O+', 28.575, 77.321, 'Noida', 6, '2026-08-25'),
('b4', 'bank3', 'Fortis Blood Bank, Gurugram', 'B+', 28.4744, 77.0839, 'Gurugram', 3, '2026-09-05');

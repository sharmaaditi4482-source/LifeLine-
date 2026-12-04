BEGIN;
ALTER TABLE donors ADD COLUMN IF NOT EXISTS total_donations integer NOT NULL DEFAULT 0,
                   ADD COLUMN IF NOT EXISTS is_verified boolean NOT NULL DEFAULT false;

CREATE OR REPLACE FUNCTION compatible_group(recipient text, source_group text)
RETURNS boolean LANGUAGE sql IMMUTABLE STRICT AS $$
  SELECT recipient IN ('O-','O+','A-','A+','B-','B+','AB-','AB+')
     AND source_group IN ('O-','O+','A-','A+','B-','B+','AB-','AB+')
     AND (right(source_group,1) = '-' OR right(recipient,1) = '+')
     AND (rtrim(source_group,'+-') = 'O' OR rtrim(recipient,'+-') = 'AB'
          OR rtrim(source_group,'+-') = rtrim(recipient,'+-'));
$$;

CREATE OR REPLACE FUNCTION confirm_source(p_request text, p_source text)
RETURNS text LANGUAGE plpgsql AS $$
DECLARE
  r requests%ROWTYPE;
  source_name_value text;
  kind text;
BEGIN
  SELECT * INTO r FROM requests WHERE id = p_request FOR UPDATE;
  IF NOT FOUND THEN RETURN 'missing'; END IF;
  IF r.status NOT IN ('open','matched','escalated') OR r.units_needed <= 0 THEN RETURN 'conflict'; END IF;
  IF EXISTS (SELECT FROM bank_inventory WHERE id = p_source) THEN
    kind := 'bank';
    UPDATE bank_inventory SET units_available = units_available - r.units_needed
      WHERE id = p_source AND units_available >= r.units_needed
        AND expiry_date::timestamptz > clock_timestamp()
        AND compatible_group(r.blood_group, blood_group)
      RETURNING bank_name INTO source_name_value;
  ELSE
    kind := 'donor';
    UPDATE donors SET available = false WHERE id = p_source AND available
      AND compatible_group(r.blood_group, blood_group)
      AND last_donation_date::date <= CURRENT_DATE - 90
      RETURNING name INTO source_name_value;
  END IF;
  IF source_name_value IS NULL THEN RETURN 'conflict'; END IF;
  INSERT INTO matches(id,request_id,source_type,source_id,source_name,score,status,confirmed_at)
    VALUES ('confirmation_' || r.id,r.id,kind,p_source,source_name_value,0,'confirmed',now()::text);
  UPDATE requests SET status = 'confirmed' WHERE id = r.id;
  RETURN kind;
END;
$$;

CREATE OR REPLACE FUNCTION adjust_bank_total(p_bank text, p_group text, p_units integer, p_expected integer)
RETURNS text LANGUAGE plpgsql AS $$
DECLARE
  batch bank_inventory%ROWTYPE;
  current_total integer;
  delta integer;
  adjustment integer;
BEGIN
  IF p_units IS NULL OR p_units < 0 THEN RETURN 'invalid'; END IF;
  PERFORM id FROM bank_inventory WHERE bank_id = p_bank ORDER BY id FOR UPDATE;
  IF NOT FOUND THEN RETURN 'missing'; END IF;
  SELECT sum(units_available) INTO current_total FROM bank_inventory
    WHERE bank_id = p_bank AND blood_group = p_group AND expiry_date::timestamptz > now();
  IF current_total IS NULL THEN RETURN 'batch_required'; END IF;
  IF p_expected IS NOT NULL AND current_total <> p_expected THEN RETURN 'conflict'; END IF;
  delta := p_units - current_total;
  FOR batch IN SELECT * FROM bank_inventory WHERE bank_id = p_bank AND blood_group = p_group
    AND expiry_date::timestamptz > now() ORDER BY expiry_date::timestamptz, id LOOP
    EXIT WHEN delta = 0;
    adjustment := greatest(delta, -batch.units_available);
    UPDATE bank_inventory SET units_available = units_available + adjustment WHERE id = batch.id;
    delta := delta - adjustment;
  END LOOP;
  RETURN 'ok';
END;
$$;
COMMIT;

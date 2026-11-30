ALTER TABLE rsvp_responses
  ADD COLUMN IF NOT EXISTS dietary_restrictions text[] NOT NULL DEFAULT ARRAY[]::text[],
  ADD COLUMN IF NOT EXISTS dietary_other text;

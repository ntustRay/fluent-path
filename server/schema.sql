CREATE SCHEMA IF NOT EXISTS fluent_path;
REVOKE ALL ON SCHEMA fluent_path FROM PUBLIC;
CREATE TABLE IF NOT EXISTS fluent_path.progress (
  user_id uuid PRIMARY KEY REFERENCES neon_auth."user"(id) ON DELETE CASCADE,
  revision integer NOT NULL DEFAULT 1 CHECK (revision > 0),
  state jsonb NOT NULL CHECK (jsonb_typeof(state) = 'object' AND octet_length(state::text) <= 2500000),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE fluent_path.progress ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE fluent_path.progress FROM PUBLIC;

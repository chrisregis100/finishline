export const migrationSql = `
CREATE TABLE IF NOT EXISTS users (
  id text PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  email_verified boolean NOT NULL DEFAULT false,
  image text,
  role text NOT NULL DEFAULT 'user',
  timezone text NOT NULL DEFAULT 'UTC',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS sessions (
  id text PRIMARY KEY,
  expires_at timestamptz NOT NULL,
  token text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  ip_address text,
  user_agent text,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS accounts (
  id text PRIMARY KEY,
  account_id text NOT NULL,
  provider_id text NOT NULL,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  access_token text,
  refresh_token text,
  id_token text,
  access_token_expires_at timestamptz,
  refresh_token_expires_at timestamptz,
  scope text,
  password text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS verifications (
  id text PRIMARY KEY,
  identifier text NOT NULL,
  value text NOT NULL,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS verifications_identifier_idx ON verifications (identifier);
CREATE TABLE IF NOT EXISTS goals (
  id text PRIMARY KEY,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title text NOT NULL,
  source_url text,
  kind text NOT NULL,
  unit_label text NOT NULL,
  total_units integer NOT NULL,
  starting_units integer NOT NULL,
  units_done integer NOT NULL,
  minutes_per_day integer NOT NULL,
  days_per_week integer NOT NULL,
  start_date text NOT NULL,
  end_date text NOT NULL,
  timezone text NOT NULL,
  status text NOT NULL,
  plan_intro text NOT NULL DEFAULT '',
  payment_status text NOT NULL DEFAULT 'unpaid',
  amount_cents integer NOT NULL DEFAULT 7900,
  stripe_checkout_session_id text,
  stripe_payment_intent_id text,
  dev_payment boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS goals_user_idx ON goals (user_id);
CREATE TABLE IF NOT EXISTS plan_days (
  id text PRIMARY KEY,
  goal_id text NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
  day_number integer NOT NULL,
  date text NOT NULL,
  is_rest boolean NOT NULL,
  is_review boolean NOT NULL,
  review_week integer,
  target_units integer NOT NULL,
  unit_start integer,
  unit_end integer,
  title text NOT NULL,
  detail text NOT NULL
);
CREATE INDEX IF NOT EXISTS plan_days_goal_idx ON plan_days (goal_id);
CREATE UNIQUE INDEX IF NOT EXISTS plan_days_goal_day_idx ON plan_days (goal_id, day_number);
CREATE TABLE IF NOT EXISTS check_ins (
  id text PRIMARY KEY,
  goal_id text NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan_day_id text NOT NULL REFERENCES plan_days(id) ON DELETE CASCADE,
  outcome text NOT NULL,
  units_applied integer NOT NULL,
  note text NOT NULL DEFAULT '',
  ai_reply text NOT NULL DEFAULT '',
  client_id text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS check_ins_client_idx ON check_ins (client_id);
CREATE UNIQUE INDEX IF NOT EXISTS check_ins_day_idx ON check_ins (plan_day_id);
CREATE TABLE IF NOT EXISTS weekly_reviews (
  id text PRIMARY KEY,
  goal_id text NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
  week_number integer NOT NULL,
  summary text NOT NULL,
  pace text NOT NULL,
  expected_units integer NOT NULL,
  actual_units integer NOT NULL,
  decision text NOT NULL,
  minutes_per_day integer NOT NULL,
  days_per_week integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS weekly_reviews_goal_week_idx ON weekly_reviews (goal_id, week_number);
CREATE TABLE IF NOT EXISTS refund_requests (
  id text PRIMARY KEY,
  goal_id text NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status text NOT NULL,
  amount_cents integer NOT NULL,
  user_note text NOT NULL DEFAULT '',
  admin_note text NOT NULL DEFAULT '',
  stripe_refund_id text,
  simulated boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz,
  reviewed_by text
);
CREATE UNIQUE INDEX IF NOT EXISTS refund_requests_goal_idx ON refund_requests (goal_id);
CREATE TABLE IF NOT EXISTS stripe_events (
  id text PRIMARY KEY,
  type text NOT NULL,
  status text NOT NULL,
  error text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS avatars (
  user_id text PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  data_url text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS mail_outbox (
  id text PRIMARY KEY,
  email text NOT NULL,
  url text NOT NULL,
  purpose text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
`;

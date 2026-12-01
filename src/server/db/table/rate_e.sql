CREATE TABLE rate_e (
  rate_id             INTEGER       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  hourly_rate_rappen  INTEGER       NOT NULL CHECK (hourly_rate_rappen >= 0),
  drive_rate_rappen   INTEGER       NOT NULL CHECK (drive_rate_rappen >= 0),
  valid_from          DATE          NOT NULL DEFAULT CURRENT_DATE,
  valid_until         DATE,
  created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ,
  created_by          uuid          NOT NULL REFERENCES user_e (user_id) ON DELETE RESTRICT,
  updated_by          uuid          REFERENCES user_e (user_id) ON DELETE SET NULL
);
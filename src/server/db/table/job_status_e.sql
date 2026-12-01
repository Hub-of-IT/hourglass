CREATE TABLE job_status_e (
  country_cd    CHAR(2)       PRIMARY KEY,
  country_name  VARCHAR(100)  NOT NULL UNIQUE,
  created_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ,
  created_by    uuid          NOT NULL REFERENCES user_e (user_id) ON DELETE RESTRICT,
  updated_by    uuid          REFERENCES user_e (user_id) ON DELETE SET NULL
);
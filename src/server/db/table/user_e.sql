CREATE TABLE user_e (
  user_id       uuid          PRIMARY KEY DEFAULT gen_random_uuid(),
  username      VARCHAR(50)   NOT NULL UNIQUE,
  email         VARCHAR(100)  NOT NULL UNIQUE,
  password_hash TEXT          NOT NULL,
  gender_id     INTEGER       REFERENCES gender_e (gender_id),
  first_name    VARCHAR(50)   NOT NULL,
  last_name     VARCHAR(50)   NOT NULL,
  created_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ,
  created_by    uuid          NOT NULL REFERENCES user_e (user_id) ON DELETE RESTRICT,
  updated_by    uuid          REFERENCES user_e (user_id) ON DELETE SET NULL
);
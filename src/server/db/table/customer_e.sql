CREATE TABLE customer_e (
  customer_id   uuid          PRIMARY KEY DEFAULT gen_random_uuid(),
  email         VARCHAR(100)  UNIQUE,
  phone_number  VARCHAR(30),
  gender_id     INTEGER       REFERENCES gender_e (gender_id),
  customer_name VARCHAR(100)  NOT NULL,
  created_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ,
  created_by    uuid          NOT NULL REFERENCES user_e (user_id) ON DELETE RESTRICT,
  updated_by    uuid          REFERENCES user_e (user_id) ON DELETE SET NULL
);
CREATE TABLE adr_e (
  adr_id        INTEGER       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  adr_name      VARCHAR(100),
  street        VARCHAR(100)  NOT NULL,
  house_nr      VARCHAR(10),
  postal_code   VARCHAR(10)   NOT NULL,
  city          VARCHAR(60)   NOT NULL,
  country_cd    CHAR(2)       NOT NULL REFERENCES country_e (country_cd),
  created_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ,
  created_by    uuid          NOT NULL REFERENCES user_e (user_id) ON DELETE RESTRICT,
  updated_by    uuid          REFERENCES user_e (user_id) ON DELETE SET NULL
);
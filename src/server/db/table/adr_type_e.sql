CREATE TABLE adr_type_e (
  adr_type_id         INTEGER       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  adr_type_txt_short  VARCHAR(20)   NOT NULL,
  adr_type_txt_long   VARCHAR(100)  NOT NULL,
  valid_from          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  valid_until         TIMESTAMPTZ,
  created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ,
  created_by          uuid          NOT NULL REFERENCES user_e (user_id) ON DELETE RESTRICT,
  updated_by          uuid          REFERENCES user_e (user_id) ON DELETE SET NULL
);
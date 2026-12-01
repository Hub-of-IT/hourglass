CREATE TABLE user_adr_e (
  user_id       uuid          NOT NULL REFERENCES user_e (user_id),
  adr_id        INTEGER       NOT NULL REFERENCES adr_e (adr_id),
  adr_type_id   INTEGER       NOT NULL REFERENCES adr_type_e (adr_type_id),
  created_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ,
  created_by    uuid          NOT NULL REFERENCES user_e (user_id) ON DELETE RESTRICT,
  updated_by    uuid          REFERENCES user_e (user_id) ON DELETE SET NULL,
  PRIMARY KEY (user_id, adr_id)
);
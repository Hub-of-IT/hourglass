CREATE TABLE language_e (
  language_id    INTEGER       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  lang_txt_short VARCHAR(10),
  lang_txt_long  VARCHAR(100)  NOT NULL,
  created_at     TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ,
  created_by     uuid          NOT NULL REFERENCES user_e (user_id) ON DELETE RESTRICT,
  updated_by     uuid          REFERENCES user_e (user_id) ON DELETE SET NULL
);
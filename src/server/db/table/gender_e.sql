CREATE TABLE gender_e (
  gender_id         INTEGER       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  gender_txt_short  VARCHAR(1)    NOT NULL UNIQUE,
  gender_txt_long   VARCHAR(6)    NOT NULL UNIQUE
);
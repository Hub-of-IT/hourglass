CREATE TABLE job_status_e (
  job_status_id         INTEGER       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  job_status_txt_short  VARCHAR(10)   NOT NULL UNIQUE,
  job_status_txt_long   VARCHAR(50)   NOT NULL UNIQUE,
  created_at            TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ,
  created_by            uuid          NOT NULL REFERENCES user_e (user_id) ON DELETE RESTRICT,
  updated_by            uuid          REFERENCES user_e (user_id) ON DELETE SET NULL
);

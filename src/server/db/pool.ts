import pg from "pg"

// One shared pool: the API reuses open connections instead of opening a new one per request.
// The login comes from .env (loaded by `npm run api`).
export const pool = new pg.Pool({
  host:     "localhost",
  port:     5432,
  user:     process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
})

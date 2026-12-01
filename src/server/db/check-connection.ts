import pg from "pg"

/** Connects to Postgres with the login from .env and runs SELECT 1, to prove the connection works. */
async function checkConnection(): Promise<void> {
  const client = new pg.Client({
    host: "localhost",
    port: 5432,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  })

  await client.connect()

  try {
    const result = await client.query<{ one: number }>("SELECT 1 AS one")

    console.log(result.rows[0].one)
  } finally {
    await client.end()
  }
}

await checkConnection()

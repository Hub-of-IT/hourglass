import pg from "pg"

/** ************************************************************************************************************
 * checkConnection                                                                                             *
 *  Connects to Postgres with the login from .env and runs SELECT 1, so a working connection is proven         *
 *                                                                                                             *
 * @param                                                                                                      *
 *   - none                                                                                                    *
 *                                                                                                             *
 * @returns                                                                                                    *
 *   - Promise<void>                                                                                           *
 ***************************************************************************************************************/
async function checkConnection(): Promise<void> {
  const v_client = new pg.Client({
    host:     "localhost",
    port:     5432,
    user:     process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  })

  await v_client.connect()

  try {
    const v_result = await v_client.query<{ one: number }>("SELECT 1 AS one")

    console.log(v_result.rows[0].one)
  } finally {
    await v_client.end()
  }
}

await checkConnection()

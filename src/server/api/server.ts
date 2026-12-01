import { serve } from "@hono/node-server"
import { app } from "./app.ts"

const GLOBAL_PORT = 3000

// Only reachable from this computer, like the database
serve({ fetch: app.fetch, port: GLOBAL_PORT, hostname: "127.0.0.1" }, (p_info) => {
  console.log(`API listening on http://localhost:${p_info.port}`)
})

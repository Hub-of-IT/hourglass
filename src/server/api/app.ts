import { Hono } from "hono"

export const app = new Hono()

/** Answers "is the API running?" so a browser or a monitor can check quickly. */
app.get("/health", (p_c) => p_c.json({ ok: true }))

// #	What you do	                                                                                                Done when
// 1	Install pg. Write a small script that connects with the .env login and runs SELECT 1.	                    It prints 1.
// 2	Install Hono and start a server with one route, GET /health.	                                            The browser shows {"ok":true}.
// 3	Add GET /job-statuses, returning the three rows from job_status_e. It's the simplest table.	                The browser shows your three statuses.
// 4	The same read-only route for languages, customers and rates.	                                            Each one shows its rows (empty is fine).
// 5	POST /customers: validate the input, insert, and return the new row. Use SYSADMIN as created_by for now.	A new customer appears in Beekeeper.
// 6	GET /jobs and POST /jobs, which is the main one. It reuses the rules from calc.ts.	                        A job you post shows up in the list.
// 7	The frontend calls the API through TanStack Query and replaces fake-jobs.ts.	                            The jobs page shows real data.
// 8	Login for users (password hashing).	                                                                        Last, and a project of its own.

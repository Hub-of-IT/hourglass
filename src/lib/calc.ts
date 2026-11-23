/** Round worked time up to the next block of this many minutes. */
export type Rounding = "none" | "15" | "30"

export type JobTotalInput = {
  start:           string                                                                          // Start time of day, "HH:mm" (24h).
  end:             string                                                                          // End time of day, "HH:mm". If earlier than start, the job ends the next day.
  driveMinutes:    number                                                                          // Amount of minutes driven.
  hourlyRate:      number                                                                          // CHF per hour of interpreting.
  driveRate:       number                                                                          // CHF per hour of driving (may equal hourlyRate).
  minimumMinutes?: number                                                                          // Bill at least this many minutes of work (e.g. 60 for a 1-hour minimum).
  rounding?:       Rounding                                                                        // Rounds worked minutes UP to the next block: "none", "15" or "30".
}

export type JobTotal = {
  workedMinutes: number                                                                            // Actual time between start and end.
  billedMinutes: number                                                                            // Worked time after rounding and minimum duration.
  driveMinutes:  number
  workAmount:    number                                                                            // All amounts in CHF, rounded to the cent.
  driveAmount:   number
  total:         number
}

const GLOBAL_MINUTES_PER_DAY = 24 * 60 // 1440 minutes

/** ************************************************************************************************************
 * parseTime                                                                                                   *
 *  Parses the inputed Time, throws on malformed/unallowed Inputs, so bad/wrong data never reaches an invoice  *
 *                                                                                                             *
 * @param                                                                                                      *
 *   - p_time: string                                                                                          *
 *                                                                                                             *
 * @returns                                                                                                    *
 *   - v_result: number                                                                                        *
 ***************************************************************************************************************/
export function parseTime(p_time: string): number {
  const v_match = /^(\d{1,2}):(\d{2})$/.exec(p_time)

  if (!v_match)
    throw new Error(`Invalid time: "${p_time}"`)

  const v_hours = Number(v_match[1])
  const v_minutes = Number(v_match[2])

  if (v_hours > 23 || v_minutes > 59)                                                              // If the amount of hours is higher than 23 OR the minutes is higher than 59, throw an error since its not possible
    throw new Error(`Invalid time: "${p_time}"`)

  const v_result = v_hours * 60 + v_minutes

  return v_result
}

/** ************************************************************************************************************
 * durationMinutes                                                                                             *
 *  Minutes from start to end; wraps past midnight when the END Time is lower than START time                  *
 *                                                                                                             *
 * @param                                                                                                      *
 *   - p_startTime: string                                                                                     *
 *   - p_endTime:   string                                                                                     *
 *                                                                                                             *
 * @returns                                                                                                    *
 *   - number                                                                                                  *
 ***************************************************************************************************************/
export function durationMinutes(p_startTime: string, p_endTime: string): number {
  const v_diff = parseTime(p_endTime) - parseTime(p_startTime)
  const v_result = v_diff < 0 ? v_diff + GLOBAL_MINUTES_PER_DAY : v_diff

  return v_result
}

/** ************************************************************************************************************
 * roundUpMinutes                                                                                              *
 *  Rounds worked minutes up to the next block of 15 or 30 minutes. "none" leaves them unchanged.              *
 *                                                                                                             *
 * @param                                                                                                      *
 *   - p_minutes:  number                                                                                      *
 *   - p_rounding: Rounding                                                                                    *
 *                                                                                                             *
 * @returns                                                                                                    *
 *   - v_result: number                                                                                        *
 ***************************************************************************************************************/
export function roundUpMinutes(p_minutes: number, p_rounding: Rounding): number {
  if (p_rounding === "none")
    return p_minutes
  const v_block = Number(p_rounding)
  const v_result = Math.ceil(p_minutes / v_block) * v_block

  return v_result
}

/** ************************************************************************************************************
 * amountInRappen                                                                                              *
 *  Money is computed in Rappen (integer cents) to avoid floating-point drift.                                 *
 *                                                                                                             *
 * @param                                                                                                      *
 *   - p_minutes:     number                                                                                   *
 *   - p_ratePerHour: number                                                                                   *
 *                                                                                                             *
 * @returns                                                                                                    *
 *   - number                                                                                                  *
 ***************************************************************************************************************/
function amountInRappen(p_minutes: number, p_ratePerHour: number): number {
  const v_result = Math.round((p_minutes * p_ratePerHour * 100) / 60)

  return v_result
}

/** ************************************************************************************************************
 * calculateJobTotal                                                                                           *
 *  Calculates the total of one job: worked time (rounded, with an optional minimum) plus drive time,          *
 *  each at its own hourly rate. Money is computed in Rappen so the totals never drift.                        *
 *  Throws if drive time, rates or the minimum duration are negative.                                          *
 *                                                                                                             *
 * @param                                                                                                      *
 *   - p_input: JobTotalInput                                                                                  *
 *                                                                                                             *
 * @returns                                                                                                    *
 *   - JobTotal: worked/billed/drive minutes and work/drive/total amounts in CHF                               *
 ***************************************************************************************************************/
export function calculateJobTotal(p_input: JobTotalInput): JobTotal {
  const v_driveMinutes = p_input.driveMinutes
  const v_hourlyRate = p_input.hourlyRate
  const v_driveRate = p_input.driveRate
  const v_rounding = p_input.rounding ?? "none"
  const v_minimumMinutes = p_input.minimumMinutes ?? 0

  if (v_driveMinutes < 0 || v_hourlyRate < 0 || v_driveRate < 0 || v_minimumMinutes < 0) {
    throw new Error("Drive time, rates and minimum duration must not be negative")
  }

  const v_workedMinutes = durationMinutes(p_input.start, p_input.end)
  const v_billedMinutes = Math.max(roundUpMinutes(v_workedMinutes, v_rounding), v_minimumMinutes)

  const v_workRappen = amountInRappen(v_billedMinutes, v_hourlyRate)
  const v_driveRappen = amountInRappen(v_driveMinutes, v_driveRate)

  const v_result = {
    workedMinutes: v_workedMinutes,
    billedMinutes: v_billedMinutes,
    driveMinutes: v_driveMinutes,
    workAmount: v_workRappen / 100,
    driveAmount: v_driveRappen / 100,
    total: (v_workRappen + v_driveRappen) / 100,
  }

  return v_result
}

const GLOBAL_CHF = new Intl.NumberFormat("de-CH", { style: "currency", currency: "CHF" })

/** 1234.5 -> "CHF 1’234.50" (Swiss formatting). */
export function formatCHF(p_amount: number): string {
  return GLOBAL_CHF.format(p_amount)
}

/** 150 -> "2 h 30 min", 45 -> "45 min", 120 -> "2 h". */
export function formatMinutes(p_minutes: number): string {
  const v_hours = Math.floor(p_minutes / 60)
  const v_minutes = p_minutes % 60
  if (v_hours === 0)
    return `${v_minutes} min`
  if (v_minutes === 0)
    return `${v_hours} h`

  return `${v_hours} h ${v_minutes} min`
}

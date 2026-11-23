import { format, parseISO } from "date-fns"
import type { Job } from "@/types/job"

export type MonthGroup = {
  /** "2026-10", stable key for React lists. */
  key: string
  /** "October 2026". */
  label: string
  jobs: Job[]
}

/** Groups jobs by month, newest month first; jobs inside a month sorted by date and start time. */
export function groupJobsByMonth(p_jobs: Job[]): MonthGroup[] {
  const v_sorted = [...p_jobs].sort(
    (p_a, p_b) => p_a.date.localeCompare(p_b.date) || p_a.start.localeCompare(p_b.start),
  )
  const v_groups = new Map<string, MonthGroup>()
  for (const v_job of v_sorted) {
    const v_key = v_job.date.slice(0, 7)
    let v_group = v_groups.get(v_key)
    if (!v_group) {
      v_group = { key: v_key, label: format(parseISO(v_job.date), "MMMM yyyy"), jobs: [] }
      v_groups.set(v_key, v_group)
    }
    v_group.jobs.push(v_job)
  }

  return [...v_groups.values()].sort((p_a, p_b) => p_b.key.localeCompare(p_a.key))
}

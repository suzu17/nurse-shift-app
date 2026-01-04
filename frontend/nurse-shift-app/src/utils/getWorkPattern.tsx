import type { ShiftCell } from "../_types/ShiftCell";
import type { WorkPattern } from "../_types/WorkPattern";

export function getWorkPattern(
  nurseId: number,
  date: string,
  shifts: ShiftCell[]
): WorkPattern | undefined {
  return shifts.find(
    (s) => s.nurseId === nurseId && s.date === date
  )?.pattern;
}

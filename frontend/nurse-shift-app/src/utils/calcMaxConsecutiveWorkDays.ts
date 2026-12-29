import type { ShiftCell } from "../shift/_types/ShiftCell";
import type { WorkPattern } from "../shift/_types/WorkPattern";

const WORK_PATTERNS: WorkPattern[] = [
  "Day",
  "Evening",
  "Night",
];

export function calcMaxConsecutiveWorkDays(
  nurseId: number,
  shifts: ShiftCell[]
): number {
  const personal = shifts
    .filter((s) => s.nurseId === nurseId)
    .sort((a, b) => a.date.localeCompare(b.date));

  let max = 0;
  let current = 0;

  for (const s of personal) {
    if (WORK_PATTERNS.includes(s.pattern)) {
      current++;
      if (current > max) max = current;
    } else {
      current = 0;
    }
  }

  return max;
}

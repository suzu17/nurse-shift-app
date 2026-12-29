import type { ShiftCell } from "../shift/_types/ShiftCell";
import type { WorkPattern } from "../shift/_types/WorkPattern";

const DAY_AFTER_NIGHT_FORBIDDEN: WorkPattern[] = [
  "Day",
  "Evening",
];

export function canAssignAfterNight(
  nurseId: number,
  date: string,
  nextPattern: WorkPattern | "",
  shifts: ShiftCell[]
): boolean {
  if (nextPattern === "") return true;

  const prevDate = new Date(date);
  prevDate.setDate(prevDate.getDate() - 1);
  const prevDateStr = prevDate.toISOString().slice(0, 10);

  const prevShift = shifts.find(
    (s) => s.nurseId === nurseId && s.date === prevDateStr
  );

  if (
    prevShift?.pattern === "Evening" &&
    DAY_AFTER_NIGHT_FORBIDDEN.includes(nextPattern)
  ) {
    return false;
  }

  return true;
}

import type { ShiftCell } from "../shift/_types/ShiftCell";
import type { WorkPattern } from "../shift/_types/WorkPattern";

export type MonthlyStats = Record<WorkPattern, number>;

export function calcMonthlyStats(
  nurseId: number,
  shifts: ShiftCell[]
): MonthlyStats {
  const initial: MonthlyStats = {
    Day: 0,
    Evening: 0,
    Night: 0,
    Off: 0,
    Paid: 0,
  };

  return shifts
    .filter((s) => s.nurseId === nurseId)
    .reduce((acc, s) => {
      acc[s.pattern]++;
      return acc;
    }, initial);
}

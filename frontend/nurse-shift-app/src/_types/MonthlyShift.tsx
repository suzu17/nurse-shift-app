import type { ShiftCell } from "./ShiftCell";

export interface MonthlyShift {
  year: number;
  month: number;
  shifts: ShiftCell[];
}

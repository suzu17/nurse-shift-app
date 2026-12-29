//ルールの共通インターフェース
import type { ShiftCell } from "./ShiftCell";
import type { WorkPattern } from "./WorkPattern";

export interface CanAssignArgs {
  nurseId: number;
  date: string;
  nextPattern: WorkPattern | "";
  shifts: ShiftCell[];
  phase?: "editing" | "completed";
}
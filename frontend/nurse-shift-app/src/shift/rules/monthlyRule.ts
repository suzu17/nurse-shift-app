//月次制約
import { calcMonthlyStats } from "../../utils/calcMonthlyStats";
import type { ShiftRule } from "../_types/ShiftRule";

export const monthlyRule: ShiftRule = ({
  nurseId,
  shifts,
  phase,
}) => {
  if (phase !== "completed") return true;

  const stats = calcMonthlyStats(nurseId, shifts);

  if (stats.Off < 8) return false;

  return true;
};

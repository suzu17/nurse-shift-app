//月次制約
import { calcMonthlyStats } from "../../utils/calcMonthlyStats";
import type { ShiftRule } from "../_types/ShiftRule";

export const monthlyRule: ShiftRule = ({
  nurseId,
  shifts,
}) => {
  const stats = calcMonthlyStats(nurseId, shifts);

  if (stats.Night > 5) return false;
  if (stats.Off < 8) return false;

  return true;
};

//連勤制約
import { type ShiftRule } from "../_types/ShiftRule";
import { calcMaxConsecutiveWorkDays } from "../../utils/calcMaxConsecutiveWorkDays";

export const consecutiveRule: ShiftRule = ({
  nurseId,
  shifts,
}) => {
  const max = calcMaxConsecutiveWorkDays(nurseId, shifts);
  return max <= 5;
};
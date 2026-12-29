import type { ShiftRuleDefinition } from "../_types/ShiftRule";
import { monthlyRule } from "./monthlyRule";
import { consecutiveRule } from "./consecutiveRule";
import { afterNightRule } from "./afterNightRule"; 

export const RULES: ShiftRuleDefinition[] = [
  {
    id: "monthly",
    message: "月次の勤務条件を満たしていません",
    validate: monthlyRule,
  },
  {
    id: "consecutive",
    message: "連続勤務は5日以内にしてください",
    validate: consecutiveRule,
  },
  {
    id: "after-night",
    message: "勤務間隔のルールに違反しています",
    validate: afterNightRule,
  },
];
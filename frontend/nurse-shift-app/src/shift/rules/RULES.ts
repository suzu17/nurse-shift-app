import type { ShiftRule } from "../_types/ShiftRule";
import { monthlyRule } from "./monthlyRule";
import { consecutiveRule } from "./consecutiveRule";
import { afterNightRule } from "./afterNightRule"; 

export const RULES: ShiftRule[] = [
  monthlyRule,
  consecutiveRule,
  afterNightRule,
];
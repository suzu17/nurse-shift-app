import { type WorkPattern } from "../shift/_types/WorkPattern";

export const workPatternLabel: Record<WorkPattern, string> = {
  Day: "日勤",
  Evening: "準夜",
  Night: "深夜",
  Off: "休み",
  Paid: "有給休暇"
};

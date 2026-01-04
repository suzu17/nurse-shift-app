import { type WorkPattern } from "../_types/WorkPattern";
export function getShiftClass(pattern?: WorkPattern): string {
  if (!pattern) return "shift-cell";

  switch (pattern) {
    case "日勤":
      return "shift-cell shift-day";
    case "準夜":
      return "shift-cell shift-evening";
    case "深夜":
      return "shift-cell shift-night";
    case "休み":
      return "shift-cell shift-off";
    case "有給休暇":
      return "shift-cell shift-paid";
    default:
      return "shift-cell";
  }
}

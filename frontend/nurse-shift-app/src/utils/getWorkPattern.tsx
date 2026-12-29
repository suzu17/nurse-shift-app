import type { ShiftCell } from "../shift/_types/ShiftCell";
import type { WorkPattern } from "../shift/_types/WorkPattern";

export function getWorkPattern(//shitUtils.ts
  nurseId: number,
  date: string,
  shifts: ShiftCell[]
): WorkPattern | undefined {
    const pattern = shifts.find(
    (s) => (s.nurseId === nurseId && s.date === date
    ))?.pattern;

    console.log("s.nurseId: ", nurseId, "  patternの値: ", pattern)
    console.log("s.nurseId: ", nurseId, "  workPatternLabel[pattern]の値: ", pattern)

    return pattern;
}

export function getShiftClass(pattern?: WorkPattern): string {
  if (!pattern) return "shift-cell";

  switch (pattern) {
    case "Day":
      return "shift-cell shift-day";
    case "Evening":
      return "shift-cell shift-evening";
    case "Night":
      return "shift-cell shift-night";
    case "Off":
      return "shift-cell shift-off";
    case "Paid":
      return "shift-cell shift-paid";
    default:
      return "shift-cell";
  }
}
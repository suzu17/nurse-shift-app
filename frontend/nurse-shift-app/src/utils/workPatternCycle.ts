import type { WorkPattern } from "../shift/_types/WorkPattern";

export const WorkPatternCycle: (WorkPattern | "")[] = [
    "",
    "Day",
    "Evening",
    "Night",
    "Off",
    "Paid",
];

export function getNextWorkPattern(
    current: WorkPattern | undefined
): WorkPattern | "" {
    const index = WorkPatternCycle.indexOf(current ?? "");
    return WorkPatternCycle[(index + 1) % WorkPatternCycle.length];
}
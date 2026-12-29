//データ構造の定義
import type { CanAssignArgs } from "../shift/_types/canAssignArgs";
import type { ShiftCell } from "../shift/_types/ShiftCell";
import { RULES } from "../shift/rules/RULES";

export interface ShiftRuleViolation {
  ruleId: string;
  message: string;
}

export function getShiftRuleViolations(
  args: CanAssignArgs
): ShiftRuleViolation[] {
  // 一旦その日のシフトを外す
  const filtered = args.shifts.filter(
    (s: ShiftCell) => !(s.nurseId === args.nurseId && s.date === args.date)
  );

  // 仮想シフト作成
  const simulated : ShiftCell[] =
    args.nextPattern === ""
      ? filtered
      : [
          ...filtered, 
          {
            nurseId: args.nurseId,
            date: args.date,
            pattern: args.nextPattern,
          }
        ];

  const evaluatedArgs = {
    ...args,
    shifts: simulated,
    phase: args.phase ?? "completed",
  };

  return RULES.filter((rule) => !rule.validate(evaluatedArgs)).map(
    ({ id, message }) => ({ ruleId: id, message })
  );
}

export function canAssignShift(args: CanAssignArgs): boolean {
  return getShiftRuleViolations(args).length === 0;
}

export function getMonthlyRuleViolations(
  nurseIds: number[],
  date: string,
  shifts: ShiftCell[]
): { nurseId: number; ruleId: string; message: string }[] {
  return nurseIds.flatMap((nurseId) =>
    getShiftRuleViolations({
      nurseId,
      date,
      nextPattern: "",
      shifts,
      phase: "completed",
    })
      .filter((violation) => violation.ruleId === "monthly")
      .map((violation) => ({ nurseId, ...violation }))
  );
}
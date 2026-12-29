//データ構造の定義
import type { CanAssignArgs } from "../shift/_types/canAssignArgs";
import type { ShiftCell } from "../shift/_types/ShiftCell";
import { RULES } from "../shift/rules/RULES";

export function canAssignShift(args: CanAssignArgs): boolean {
  // 一旦その日のシフトを外す
  const filtered = args.shifts.filter(
    (s:ShiftCell) => !(s.nurseId === args.nurseId && s.date === args.date)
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

  // すべてのルールを評価
  return RULES.every((rule) => // .every：全てtrueならtrue、ひとつでもfalseならfalseを返す
    rule({ ...args, shifts: simulated, phase: args.phase ?? "completed" })
  );
}
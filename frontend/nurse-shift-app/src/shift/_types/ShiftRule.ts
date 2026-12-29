//全てのルールは同じ引数を受け取るという制約を規定している
import type { CanAssignArgs } from "./canAssignArgs";

export type ShiftRule = (args: CanAssignArgs) => boolean;

export interface ShiftRuleDefinition {
  id: string;
  message: string;
  validate: ShiftRule;
}

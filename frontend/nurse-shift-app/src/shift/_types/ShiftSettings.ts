import type { Role } from "./Nurse";

export type ShiftSystem = "two-shift" | "three-shift";

export interface ShiftSettings {
    system: ShiftSystem;
    maxNightDutyCountByRole: Partial<Record<Role, number>>;
}

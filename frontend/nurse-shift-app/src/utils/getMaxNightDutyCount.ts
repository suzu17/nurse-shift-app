import type { Role } from "../shift/_types/Nurse";
import type { ShiftSettings } from "../shift/_types/ShiftSettings";

export function getMaxNightDutyCount(
    role: Role,
    settings: ShiftSettings
): number {
    const roleOverride = settings.maxNightDutyCountByRole[role];
    if (roleOverride !== undefined) return roleOverride;

    return settings.system === "two-shift" ? 4 : 8;
}

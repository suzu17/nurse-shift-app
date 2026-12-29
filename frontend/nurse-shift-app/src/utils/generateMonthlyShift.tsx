import { type ShiftCell } from "../shift/_types/ShiftCell";
import { type WorkPattern } from "../shift/_types/WorkPattern"
import { type Nurse } from "../shift/_types/Nurse";
import { type ShiftSettings } from "../shift/_types/ShiftSettings";
import { defaultShiftSettings } from "../data/shiftSettings";
import { getMaxNightDutyCount } from "./getMaxNightDutyCount";

// interface Nurse {
//   id: number;
//   name: string;
//   team: string; 
//   isNew?: boolean;
// }

export function generateMonthlyShift(
  year: number,
  month: number,
  nurses: Nurse[],
  settings: ShiftSettings = defaultShiftSettings
): ShiftCell[] {
  const daysInMonth = new Date(year, month, 0).getDate();
  const shifts: ShiftCell[] = [];

  const nightDutyCount: Record<number, number> = {};
  const daysOffCount: Record<number, number> = {};

  nurses.forEach(n => {
    nightDutyCount[n.id] = 0;
    daysOffCount[n.id] = 0;
  });


  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    
    const offStaff = nurses.filter(n => n.wishes?.includes(dateStr));
    const availableStaff = nurses.filter(n => !offStaff.includes(n));

    const dayStaff: Nurse[] = [];
    const team = Array.from(new Set(availableStaff.map(n => n.team)));
    team.forEach(team => {
      const teamMembers = availableStaff.filter(n => n.team === team);
      if (teamMembers.length > 0) {
        const pick = teamMembers.sort(() => Math.random() - 0.5)[0];
        dayStaff.push(pick);
      }
    });

    const eveningStaff = availableStaff
      .filter(n =>
        !dayStaff.includes(n) &&
        nightDutyCount[n.id] < getMaxNightDutyCount(n.role, settings)
      )
      .sort(() => Math.random() - 0.5)
      .slice(0, 1);

    const nightStaff = availableStaff
      .filter(n =>
        !dayStaff.includes(n) &&
        !eveningStaff.includes(n) &&
        nightDutyCount[n.id] < getMaxNightDutyCount(n.role, settings)
      )
      .sort(() => Math.random() - 0.5)
      .slice(0, 1);

    nurses.forEach(n => {
      let pattern: WorkPattern = "Off";

      if (offStaff.includes(n)) pattern = "Off";
      else if (dayStaff.includes(n)) pattern = "Day";
      else if (eveningStaff.includes(n)) {
        pattern = "Evening";
        nightDutyCount[n.id] += 0.5;
      } else if (nightStaff.includes(n)) {
        pattern = "Night";
        nightDutyCount[n.id] += 0.5;
      } else {
        pattern = "Off";
      }

      if (pattern === "Off") daysOffCount[n.id]++;

      shifts.push({ nurseId: n.id, date: dateStr, pattern });
    });
  }

  return shifts;
}

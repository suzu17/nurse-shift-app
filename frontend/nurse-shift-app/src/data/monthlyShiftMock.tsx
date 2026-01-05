import type { MonthlyShift } from "../_types/MonthlyShift";

export const monthlyShiftMock: MonthlyShift = {
  year: 2026,
  month: 5,
  shifts: [
    { nurseId: 1, date: "2026-05-01", pattern: "Day" },
    { nurseId: 1, date: "2026-05-02", pattern: "Off" },
    { nurseId: 1, date: "2026-05-03", pattern: "Night" },

    { nurseId: 2, date: "2026-05-01", pattern: "Evening" },
    { nurseId: 2, date: "2026-05-02", pattern: "Paid" },
    { nurseId: 2, date: "2026-05-03", pattern: "Day" },
  ],
};

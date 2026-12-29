import type { MonthlyShift } from "../shift/_types/MonthlyShift";

export const monthlyShiftMock: MonthlyShift = {
  year: 2026,
  month: 5,
  shifts: [
    { nurseId: 1, date: "2026-05-01", pattern: "Day" },
    { nurseId: 1, date: "2026-05-02", pattern: "Day" },
    { nurseId: 1, date: "2026-05-03", pattern: "Day" },
    { nurseId: 1, date: "2026-05-04", pattern: "Off" },
    { nurseId: 1, date: "2026-05-05", pattern: "Evening" },
    { nurseId: 1, date: "2026-05-06", pattern: "Night" },
    { nurseId: 1, date: "2026-05-07", pattern: "Off" },

    { nurseId: 2, date: "2026-05-01", pattern: "Evening" },
    { nurseId: 2, date: "2026-05-02", pattern: "Paid" },
    { nurseId: 2, date: "2026-05-03", pattern: "Day" },
    { nurseId: 2, date: "2026-05-04", pattern: "Day" },
    { nurseId: 2, date: "2026-05-05", pattern: "Day" },
    { nurseId: 2, date: "2026-05-06", pattern: "Off" },
    { nurseId: 2, date: "2026-05-07", pattern: "Day" },
    
  ],
};

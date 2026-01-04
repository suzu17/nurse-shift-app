import type { MonthlyShift } from "../_types/MonthlyShift";

export const monthlyShiftMock: MonthlyShift = {
  year: 2026,
  month: 5,
  shifts: [
    { nurseId: 1, date: "2026-05-01", pattern: "日勤" },
    { nurseId: 1, date: "2026-05-02", pattern: "休み" },
    { nurseId: 1, date: "2026-05-03", pattern: "深夜" },

    { nurseId: 2, date: "2026-05-01", pattern: "準夜" },
    { nurseId: 2, date: "2026-05-02", pattern: "有給休暇" },
        { nurseId: 2, date: "2026-05-03", pattern: "日勤" },
  ],
};

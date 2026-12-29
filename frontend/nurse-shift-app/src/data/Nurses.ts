import type { Nurse } from "../shift/_types/Nurse";

export const nurses: Nurse[] = [
    { id: 1, name: "鈴木", role: "新人", minDaysOff: 8, maxNightshifts: 4 },
    { id: 2, name: "木下", role: "ローテーター", minDaysOff: 8, maxNightshifts: 4 },
    // { id: 3, name: "新井", role:"若手(L:Ok)", minDaysOff:8 },
    // { id: 4, name: "進藤", role:"若手(L:No)", minDaysOff:8 },
    // { id: 5, name: "駒井", role:"中堅以上", minDaysOff:8 },
    // { id: 6, name: "森下", role:"役職あり", minDaysOff:8 },
]
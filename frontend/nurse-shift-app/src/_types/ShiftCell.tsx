import type { Nurse } from "./Nurse";
import type { WorkPattern } from "./WorkPattern";

//1人1日1シフトを規定
export interface ShiftCell {
    nurseId: number;
    date: string;
    pattern: WorkPattern;
}
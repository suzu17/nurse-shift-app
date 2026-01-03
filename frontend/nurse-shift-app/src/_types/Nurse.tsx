export type Role = 
      "新人" 
    | "ローテーター" 
    | "若手(L:Ok)" 
    | "若手(L:No)" 
    | "中堅以上" 
    | "役職あり"

export interface Nurse {
    id: number;
    name: string;
    role: Role;
    maxNightshifts: number;//夜勤の最大回数
    minDaysOff: number;
}

//あとで、teamを追加
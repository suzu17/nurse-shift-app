//深夜→日勤・準夜禁止 準夜・準夜→日勤禁止・準夜禁止
import type { ShiftRule } from "../_types/ShiftRule";
import type { ShiftCell } from "../_types/ShiftCell";

export const afterNightRule: ShiftRule = ({
  nurseId,
  date,
  nextPattern,
  shifts,
}) => {
  if (nextPattern === "") return true;

  const [year, month, day] = date.split("-").map(Number);
  const getDateStr = (offset: number) =>
    new Date(Date.UTC(year, month - 1, day + offset))
      .toISOString()
      .slice(0, 10);

  const prevDate = getDateStr(-1);
  const twoPrevDate = getDateStr(-2);

  const prevShift: ShiftCell | undefined = shifts.find((s) => s.nurseId === nurseId && s.date === prevDate);
  const twoPrevShift: ShiftCell | undefined = shifts.find((s) => s.nurseId === nurseId && s.date === twoPrevDate);

  //ヘルパー関数で意味ごとに分ける
  const isPrevEvening: boolean = prevShift?.pattern === "Evening";
  const isTwoPrevEvening: boolean = twoPrevShift?.pattern === "Evening";
  const isPrevNight: boolean = prevShift?.pattern === "Night";

  if (isTwoPrevEvening && isPrevEvening && (nextPattern === "Day" || nextPattern === "Evening")) {
    return false;
  }

  if (isTwoPrevEvening && isPrevNight && (nextPattern === "Day" || nextPattern === "Evening" || nextPattern === "Night")) {
    return false;
  }

  if (isPrevEvening && nextPattern === "Day") {
    return false;
  }

  return true;
};
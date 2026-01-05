import { useState, type JSX } from "react";
import type { MonthlyShift } from "../_types/MonthlyShift";
import "../styles/Shift.css"
import { nurses } from "../data/Nurses";
import { getWorkPattern, getShiftClass } from "../utils/getWorkPattern";
import { monthlyShiftMock } from "../data/monthlyShiftMock";
import { workPatternLabel } from "../utils/workPatternLabel";
import { getNextWorkPattern } from "../utils/workPatternCycle";

export function Shift (): JSX.Element {
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;

    const [year, setYear] = useState(currentYear);
    const [month, setMonth] = useState(currentMonth);

    const daysInMonth = new Date(year, month, 0).getDate();
    const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1 );

    const [monthlyShift, setMonthlyShift] = useState<MonthlyShift>(monthlyShiftMock);

    function handleCellClick(nurseId: number, date: string) {
        setMonthlyShift((prev) => {
            const nextPattern = getNextWorkPattern(
                getWorkPattern(nurseId, date, prev.shifts)
            );

            const filtered = prev.shifts.filter(
                (s) => !(s.nurseId === nurseId && s.date === date)
            );

        return {
            ...prev,
            shifts:
            nextPattern === ""
                ? filtered
                : [
                    ...filtered,
                    {
                    nurseId,
                    date,
                    pattern: nextPattern,
                    },
                ],
        };
        });
    }

    return (
        <div className="shift-container">
            <h1>シフト表</h1>
            
                <div className="shift-controls">
                    <label>年度:</label>
                    <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
                        {Array.from({ length: 5 }, (_, i) => currentYear - 2 + i).map((y) => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </select>

                    <label>月</label>
                    <select value={month} onChange={(e) => setMonth(Number(e.target.value))}>
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                            <option key={m} value={m}>{m}</option>
                        ))}
                    </select>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>名前</th>
                            {dates.map((d) => (
                                <th key={`date-${d}`}>{d}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {nurses.map((n) => (
                            <tr key={n.id}>
                                <th>{n.name}</th>

                                {dates.map((d) => {
                                    const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
                                    
                                    const pattern = getWorkPattern(
                                        n.id,
                                        dateStr,
                                        monthlyShift.shifts
                                    );

                                    return (
                                        <td
                                            key={`${n.id}-${d}`}
                                            className={getShiftClass(pattern)}
                                            onClick={() => handleCellClick(n.id, dateStr)}
                                            >
                                            {pattern ? workPatternLabel[pattern] : ""}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
        </div>
    );
}
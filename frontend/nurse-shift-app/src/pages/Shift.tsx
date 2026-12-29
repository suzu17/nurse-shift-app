import { useState, type JSX } from "react";
import "../styles/Shift.css"
import { nurses } from "../data/Nurses";
import type { ShiftCell } from "../shift/_types/ShiftCell";
import { getWorkPattern, getShiftClass } from "../utils/getWorkPattern";
import { monthlyShiftMock } from "../data/monthlyShiftMock";
import { workPatternLabel } from "../utils/workPatternLabel";
import { getNextWorkPattern } from "../utils/workPatternCycle";
import {
    getMonthlyRuleViolations,
    getShiftRuleViolations,
} from "../utils/canAssignShift";

export function Shift (): JSX.Element {
    const currentYear = new Date().getFullYear();
    const [year, setYear] = useState(monthlyShiftMock.year);
    const [month, setMonth] = useState(monthlyShiftMock.month);
    const [shiftsByMonth, setShiftsByMonth] = useState<Record<string, ShiftCell[]>>({
        [`${monthlyShiftMock.year}-${String(monthlyShiftMock.month).padStart(2, "0")}`]:
            monthlyShiftMock.shifts,
    });
    const [editingViolations, setEditingViolations] = useState<
        { nurseId: number; ruleId: string; message: string }[]
    >([]);
    const [monthlyViolations, setMonthlyViolations] = useState<number[] | null>(null);

    const daysInMonth = new Date(year, month, 0).getDate();
    const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1 );
    const monthKey = `${year}-${String(month).padStart(2, "0")}`;
    const shifts = shiftsByMonth[monthKey] ?? [];

    function handleCellClick(nurseId: number, date: string) {
        const nextPattern = getNextWorkPattern(
            getWorkPattern(nurseId, date, shifts)
        );

        setEditingViolations(
            getShiftRuleViolations({
                nurseId,
                date,
                nextPattern,
                shifts,
                phase: "editing",
            }).map((violation) => ({ nurseId, ...violation }))
        );
        setMonthlyViolations(null);

        setShiftsByMonth((prev) => {
            const currentShifts = prev[monthKey] ?? [];
            const filtered = currentShifts.filter(
                (s) => !(s.nurseId === nurseId && s.date === date)
            );

            return {
                ...prev,
                [monthKey]:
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
                    <select
                        value={year}
                        onChange={(e) => {
                            setYear(Number(e.target.value));
                            setMonthlyViolations(null);
                            setEditingViolations([]);
                        }}
                    >
                        {Array.from({ length: 5 }, (_, i) => currentYear - 2 + i).map((y) => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </select>

                    <label>月</label>
                    <select
                        value={month}
                        onChange={(e) => {
                            setMonth(Number(e.target.value));
                            setMonthlyViolations(null);
                            setEditingViolations([]);
                        }}
                    >
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                            <option key={m} value={m}>{m}</option>
                        ))}
                    </select>
                    <button
                        type="button"
                        onClick={() => {
                            const lastDate = `${monthKey}-${String(daysInMonth).padStart(2, "0")}`;
                            setMonthlyViolations(
                                getMonthlyRuleViolations(
                                    nurses.map((nurse) => nurse.id),
                                    lastDate,
                                    shifts
                                ).map((violation) => violation.nurseId)
                            );
                        }}
                    >
                        月次制約を確認
                    </button>
                </div>

                {monthlyViolations !== null && (
                    <p className="shift-validation" role="status">
                        {monthlyViolations.length === 0
                            ? "選択月の月次制約を満たしています"
                            : `月次制約を満たしていない看護師: ${nurses
                                .filter((nurse) => monthlyViolations.includes(nurse.id))
                                .map((nurse) => nurse.name)
                                .join("、")}`}
                    </p>
                )}

                {editingViolations.length > 0 && (
                    <ul className="shift-validation" role="status">
                        {editingViolations.map((violation) => {
                            const nurse = nurses.find((n) => n.id === violation.nurseId);
                            return (
                                <li key={`${violation.nurseId}-${violation.ruleId}`}>
                                    {nurse?.name}: {violation.message}
                                </li>
                            );
                        })}
                    </ul>
                )}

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
                                        shifts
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
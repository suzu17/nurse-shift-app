import { useState, type JSX } from "react";
import "../styles/Shift.css"
import { nurses } from "../data/Nurses";

export function Shift (): JSX.Element {
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;

    const [year, setYear] = useState(currentYear);
    const [month, setMonth] = useState(currentMonth);

    const daysInMonth = new Date(year, month, 0).getDate();//指定した月の最終日の日付を取得
    const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1 );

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
                            <th>日付</th>
                            {dates.map((d) => (
                                <th key={d}>{d}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {nurses.map((n) => (
                            <th key={n.id}>{n.name}</th>
                        ))}
                    </tbody>
                </table>
        </div>
    );
}
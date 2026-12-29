import { nurses } from "../data/Nurses";
import { type Nurse } from "../shift/_types/Nurse";
import "../styles/Members.css";
import type { JSX } from "react";

export function Members (): JSX.Element {
    return (
        <div className="members-container">
            <h1>Members</h1>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>名前</th>
                        <th>役職</th>
                        {/* <th>有給取得日数</th> */}
                    </tr>
                </thead>
                <tbody>
                    {nurses.map((n: Nurse) => (
                        <tr key={n.id}>
                            <td>{n.id}</td>
                            <td>{n.name}</td>
                            <td>{n.role}</td>
                            <td>{n.minDaysOff}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
};
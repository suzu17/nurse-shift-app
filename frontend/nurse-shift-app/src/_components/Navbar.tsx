import { Link } from "react-router-dom";
import "../styles/Navbar.css";
import type { JSX } from "react";

export function Navbar (): JSX.Element {
    return (
        <nav style={{ padding: 16 , borderBottom: "1px solid ccc" }}>
            <Link to="/" >Home</Link>
            <Link to="/Members" >Members</Link>
            <Link to="/Shift" >Shift</Link>
            <Link to="/Settings" >Settings</Link>
        </nav>
    )
};
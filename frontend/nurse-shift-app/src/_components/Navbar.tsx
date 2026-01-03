import { Link } from "react-router-dom";

export default function Navbar () {
    return (
        <nav style={{ padding: 16 , borderBottom: "1px solid ccc" }}>
            <Link to="/" style={{ marginRight: 12 }}>Home</Link>
            <Link to="/Members" style={{ marginRight: 12 }}>Members</Link>
            <Link to="/Shift" style={{ marginRight: 12 }}>Shift</Link>
            <Link to="/Settings" style={{ marginRight: 12 }}>Settings</Link>
        </nav>
    )
};
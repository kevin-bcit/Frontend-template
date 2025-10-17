import React from "react";
import { Link } from "react-router-dom";
import { useLoginUser } from "./hooks/useLoginUser";

type NavBarProps = {
    userName?: string;
    onLogout?: () => void;
};

const navStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0.5rem 1rem",
    background: "lightblue",
    borderBottom: "1px solid #e0e0e0",
};

const leftStyle: React.CSSProperties = {
    display: "flex",
    gap: "1rem",
    alignItems: "center",
};

const rightStyle: React.CSSProperties = {
    display: "flex",
    gap: "0.75rem",
    alignItems: "center",
};

const linkStyle: React.CSSProperties = {
    textDecoration: "none",
    color: "#333",
    fontWeight: 500,
};

const userNameStyle: React.CSSProperties = {
    color: "#333",
    fontSize: "0.95rem",
};

export default function NavBar({ userName, onLogout }: NavBarProps) {
    const { loginUser } = useLoginUser()
    return (
        <nav style={navStyle}>
            <div style={leftStyle}>
                <Link to="/" style={linkStyle}>
                    Home
                </Link>
                <Link to="/page1" style={linkStyle}>
                    Page 1
                </Link>
                <Link to="/page2" style={linkStyle}>
                    Page 2
                </Link>
            </div>

            <div style={rightStyle}>
                <span style={userNameStyle}>{userName ?? loginUser}</span>
                <button
                    type="button"
                    onClick={() => {
                        if (onLogout) onLogout();
                    }}
                    style={{
                        padding: "0.35rem 0.6rem",
                        borderRadius: 4,
                        border: "1px solid #ccc",
                        background: "#fff",
                        cursor: onLogout ? "pointer" : "not-allowed",
                    }}
                    disabled={!onLogout}
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}
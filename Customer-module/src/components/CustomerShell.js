"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCustomerStore } from "@/store/customer.store";
import { customerApi } from "@/lib/api";
import { useEffect, useState, useRef } from "react";

const links = [
    ["▦", "Dashboard", "/dashboard"],
    ["＋", "Book Transport", "/book"],
    ["▤", "My Orders", "/orders"],
    ["⌖", "Track Booking", "/track/current"],
    ["♙", "My Profile", "/profile"],
    ["⌂", "Addresses", "/addresses"],
    ["♧", "Notifications", "/notifications"],
    ["⚙", "Settings", "/settings"]
];

export default function CustomerShell({ children }) {
    const path = usePathname();
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    const { customer, isAuthenticated, logout, setProfileImage } = useCustomerStore();

    useEffect(() => {
        if (!isAuthenticated) {
            router.replace("/login");
            return;
        }

        customerApi.profile()
            .then(r => {
                const image = r.data?.profile_image;
                if (image) setProfileImage(image);
            })
            .catch(e => console.error("Profile image fetch error:", e));

    }, [isAuthenticated, router, setProfileImage]);

    // close dropdown on outside click
    useEffect(() => {
        const handleClick = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    const signOut = async () => {
        try {
            await customerApi.logout();
        } catch (e) { }

        logout();
        router.replace("/login");
    };

    if (!isAuthenticated)
        return <div className="empty">Checking your session…</div>;

    const initials =
        customer?.customer_name
            ?.split(" ")
            .map(n => n[0])
            .join("")
            .slice(0, 2)
            .toUpperCase() || "C";

    return (
        <div className="app-shell">
            <style>{`
                .app-shell { display:flex; min-height:100vh; background:var(--bg); transition: background 0.3s ease; }
                .sidebar {
                    width: 260px;
                    background: linear-gradient(180deg, #0b3d3a 0%, #0f5c56 60%, #087e78 100%);
                    color: #d7f2ef;
                    display:flex;
                    flex-direction:column;
                    padding: 24px 18px;
                    gap: 20px;
                    position: sticky;
                    top: 0;
                    height: 100vh;
                }
                .brand {
                    font-size: 22px;
                    font-weight: 800;
                    color: #fff;
                    text-decoration: none;
                    letter-spacing: 0.5px;
                    padding: 4px 8px 16px;
                    border-bottom: 1px solid rgba(255,255,255,0.12);
                }
                .brand span { color: #4dd8c8; }
                .side-label {
                    font-size: 11px;
                    letter-spacing: 1.4px;
                    color: #7fb3ae;
                    margin: 8px 8px 6px;
                    font-weight: 700;
                }
                .side-link {
                    display:flex;
                    align-items:center;
                    gap: 12px;
                    padding: 11px 14px;
                    border-radius: 10px;
                    color: #d7f2ef;
                    text-decoration: none;
                    font-size: 14.5px;
                    font-weight: 500;
                    transition: all 0.2s ease;
                    margin-bottom: 2px;
                }
                .side-link:hover {
                    background: rgba(255,255,255,0.08);
                    color: #fff;
                    transform: translateX(3px);
                }
                .side-link.active {
                    background: rgba(255,255,255,0.16);
                    color: #fff;
                    font-weight: 600;
                    box-shadow: inset 3px 0 0 #4dd8c8;
                }
                .side-link span { font-size: 16px; width: 20px; text-align:center; }

                .shell-main { flex: 1; display:flex; flex-direction:column; min-width:0; }

                .app-header {
                    display:flex;
                    justify-content: space-between;
                    align-items:center;
                    padding: 16px 32px;
                    background: var(--header-bg);
                    backdrop-filter: blur(10px);
                    border-bottom: 1px solid var(--line);
                    position: sticky;
                    top: 0;
                    z-index: 20;
                    transition: background 0.3s ease, border-color 0.3s ease;
                }
                .app-content { padding: 28px 32px; }

                .profile-wrap { position: relative; }
                .profile-btn {
                    display:flex;
                    align-items:center;
                    gap: 10px;
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 999px;
                    padding: 5px 14px 5px 5px;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .profile-btn:hover { box-shadow: 0 4px 12px rgba(8,126,120,0.12); }
                .avatar {
                    width: 38px; height: 38px; border-radius: 50%;
                    overflow: hidden;
                    background: linear-gradient(135deg, #087e78, #4dd8c8);
                    display:grid; place-items:center;
                    color:#fff; font-weight: 800; font-size: 14px;
                    flex-shrink: 0;
                }
                .avatar img { width:100%; height:100%; object-fit:cover; }

                .dropdown {
                    position:absolute;
                    right: 0;
                    top: calc(100% + 8px);
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 12px;
                    box-shadow: 0 12px 30px rgba(0,0,0,0.2);
                    min-width: 200px;
                    padding: 8px;
                    z-index: 30;
                    animation: fadeIn 0.15s ease;
                }
                @keyframes fadeIn { from{opacity:0; transform: translateY(-4px);} to{opacity:1; transform:none;} }
                .dropdown a, .dropdown button {
                    display:flex; align-items:center; gap: 10px;
                    width:100%; padding: 10px 12px;
                    border: 0; background: transparent;
                    border-radius: 8px;
                    font-size: 14px;
                    color: var(--ink);
                    text-decoration: none;
                    cursor: pointer;
                    text-align: left;
                    transition: 0.2s;
                }
                .dropdown a:hover, .dropdown button:hover {
                    background: var(--bg); 
                    color: var(--brand);
                }
                .dropdown .danger:hover { background: rgba(180,35,24,0.1); color: #b42318; }
                .dropdown hr { border:0; border-top:1px solid var(--line); margin: 6px 4px; }

                .pill {
                    background: var(--bg);
                    color: var(--brand);
                    font-size: 12px;
                    font-weight: 700;
                    padding: 5px 12px;
                    border-radius: 999px;
                    transition: background 0.3s ease;
                }

                @media (max-width: 900px) {
                    .sidebar { width: 72px; padding: 20px 10px; }
                    .brand { font-size: 0; padding: 8px; text-align:center; }
                    .brand::before { content: "TH"; font-size: 18px; color: #fff; }
                    .side-label { display:none; }
                    .side-link { justify-content:center; padding: 12px; font-size: 0; }
                    .side-link span { font-size: 18px; }
                    .app-header { padding: 12px 16px; }
                    .app-content { padding: 20px 16px; }
                    .profile-name { display:none; }
                }
            `}</style>

            <aside className="sidebar">
                <Link className="brand" href="/dashboard">
                    Transport<span>Hub</span>
                </Link>

                <div>
                    <div className="side-label">WORKSPACE</div>

                    {links.map(([icon, label, url]) => (
                        <Link
                            key={url}
                            href={url}
                            className={`side-link ${path === url || path.startsWith(url + "/") ? "active" : ""}`}
                            title={label}
                        >
                            <span>{icon}</span>
                            {label}
                        </Link>
                    ))}
                </div>

                <div style={{ marginTop: "auto" }}>
                    <div className="side-label">ACCOUNT</div>

                    <button
                        className="side-link"
                        onClick={signOut}
                        style={{ width: "100%", border: 0, background: "transparent", textAlign: "left", cursor: "pointer" }}
                    >
                        <span>↪</span>
                        Sign out
                    </button>
                </div>
            </aside>

            <main className="shell-main">
                <header className="app-header">
                    <div>
                        <span className="muted" style={{ fontSize: 13, color: "var(--muted)" }}>
                            Customer Portal
                        </span>

                        <div style={{ fontWeight: 800, fontSize: 18, color: "var(--ink)" }}>
                            Welcome
                            {customer?.customer_name
                                ? `, ${customer.customer_name}`
                                : " back"} 👋
                        </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <span className="pill">Customer</span>

                        <div className="profile-wrap" ref={menuRef}>
                            <button
                                className="profile-btn"
                                onClick={() => setMenuOpen(o => !o)}
                            >
                                <div className="avatar">
                                    {customer?.profile_image ? (
                                        <img src={customer.profile_image} alt="Profile" />
                                    ) : (
                                        initials
                                    )}
                                </div>
                                <span className="profile-name" style={{ fontWeight: 600, fontSize: 14, color: "var(--ink)" }}>
                                    {customer?.customer_name?.split(" ")[0] || "Account"}
                                </span>
                                <span style={{ fontSize: 12, color: "var(--muted)" }}>▾</span>
                            </button>

                            {menuOpen && (
                                <div className="dropdown">
                                    <Link href="/profile" onClick={() => setMenuOpen(false)}>
                                        <span>♙</span> My Profile
                                    </Link>
                                    <Link href="/settings" onClick={() => setMenuOpen(false)}>
                                        <span>⚙</span> Settings
                                    </Link>
                                    <Link href="/notifications" onClick={() => setMenuOpen(false)}>
                                        <span>♧</span> Notifications
                                    </Link>
                                    <hr />
                                    <button className="danger" onClick={signOut}>
                                        <span>↪</span> Sign out
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                <div className="app-content">{children}</div>
            </main>
        </div>
    );
}
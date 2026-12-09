"use client";

import { useEffect, useState } from "react";
import { useCustomerStore } from "@/store/customer.store";
import { useRouter } from "next/navigation";
import { customerApi } from "@/lib/api";

export default function Settings() {
    const logout = useCustomerStore(s => s.logout);
    const router = useRouter();

    const [theme, setTheme] = useState("light");
    const [emailNotifs, setEmailNotifs] = useState(true);
    const [pushNotifs, setPushNotifs] = useState(false);
    const [saved, setSaved] = useState(false);

    // Load saved theme on mount
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") || "light";
        setTheme(savedTheme);
        if (savedTheme === "dark") {
            document.documentElement.setAttribute("data-theme", "dark");
        } else {
            document.documentElement.removeAttribute("data-theme");
        }
    }, []);

    const changeTheme = (newTheme) => {
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);

        if (newTheme === "dark") {
            document.documentElement.setAttribute("data-theme", "dark");
        } else {
            document.documentElement.removeAttribute("data-theme");
        }
        showSaved();
    };

    const showSaved = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const toggleNotif = (type) => {
        if (type === "email") setEmailNotifs(!emailNotifs);
        if (type === "push") setPushNotifs(!pushNotifs);
        showSaved();
    };

    const signOut = async () => {
        try {
            await customerApi.logout();
        } catch (e) { }
        logout();
        router.replace("/login");
    };

    return (
        <>
            <style>{`
                .settings-container { max-width: 720px; display: flex; flex-direction: column; gap: 24px; }
                .settings-card {
                    background: #fff; border: 1px solid #e6ebef; border-radius: 16px;
                    padding: 28px; box-shadow: 0 4px 20px rgba(0,0,0,0.02);
                }
                .settings-title {
                    font-size: 16px; font-weight: 800; color: #1a2b33;
                    margin: 0 0 20px; padding-bottom: 12px; border-bottom: 1px solid #eef2f4;
                    display: flex; align-items: center; gap: 8px;
                }
                .theme-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
                .theme-option {
                    border: 2px solid #e6ebef; border-radius: 12px; padding: 16px;
                    display: flex; flex-direction: column; align-items: center; gap: 8px;
                    cursor: pointer; background: transparent; transition: 0.2s;
                    font-size: 13px; font-weight: 700; color: #475467;
                }
                .theme-option:hover { border-color: #cfe9e6; background: #f8fbfb; }
                .theme-option.active { border-color: #087e78; background: #f0f9f8; color: #087e78; }
                .theme-preview {
                    width: 60px; height: 40px; border-radius: 8px; border: 1px solid #d0d5dd;
                    display: flex; align-items: center; justify-content: center; font-size: 18px;
                }
                .toggle-row {
                    display: flex; justify-content: space-between; align-items: center;
                    padding: 16px 0; border-bottom: 1px solid #eef2f4;
                }
                .toggle-row:last-child { border-bottom: 0; padding-bottom: 0; }
                .toggle-info h4 { margin: 0 0 4px; font-size: 14px; font-weight: 700; color: #1a2b33; }
                .toggle-info p { margin: 0; font-size: 13px; color: #7a8a94; }
                
                /* Custom Switch */
                .switch {
                    position: relative; display: inline-block; width: 44px; height: 24px; flex-shrink: 0;
                }
                .switch input { opacity: 0; width: 0; height: 0; }
                .slider {
                    position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0;
                    background-color: #cbd5e1; transition: .3s; border-radius: 34px;
                }
                .slider:before {
                    position: absolute; content: ""; height: 18px; width: 18px;
                    left: 3px; bottom: 3px; background-color: white; transition: .3s;
                    border-radius: 50%;
                }
                input:checked + .slider { background-color: #087e78; }
                input:checked + .slider:before { transform: translateX(20px); }

                .danger-zone { border: 1px solid #fecaca; background: #fffafa; }
                .danger-zone .settings-title { border-bottom-color: #fee2e2; color: #b42318; }
                
                .toast {
                    position: fixed; bottom: 24px; right: 24px;
                    background: #087e78; color: white; padding: 12px 24px;
                    border-radius: 10px; font-size: 14px; font-weight: 600;
                    box-shadow: 0 8px 24px rgba(8,126,120,0.3);
                    animation: slideUp 0.3s ease; z-index: 999;
                }
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            <div className="page-head">
                <div>
                    <div className="eyebrow">PREFERENCES</div>
                    <h1 style={{ fontSize: 28, margin: "4px 0 8px", fontWeight: 800 }}>Settings</h1>
                    <p className="muted" style={{ margin: 0 }}>Manage your account preferences and portal session.</p>
                </div>
            </div>

            <div className="settings-container">

                {/* Theme Section */}
                <div className="settings-card">
                    <h2 className="settings-title">🎨 Appearance</h2>
                    <p className="muted" style={{ marginTop: -10, marginBottom: 20, fontSize: 13 }}>
                        Choose how TransportHub looks to you.
                    </p>
                    <div className="theme-grid">
                        <button className={`theme-option ${theme === "light" ? "active" : ""}`} onClick={() => changeTheme("light")}>
                            <div className="theme-preview" style={{ background: "#f5f7fa", color: "#101828" }}>☀️</div>
                            Light
                        </button>
                        <button className={`theme-option ${theme === "dark" ? "active" : ""}`} onClick={() => changeTheme("dark")}>
                            <div className="theme-preview" style={{ background: "#1e293b", color: "#fff" }}>🌙</div>
                            Dark
                        </button>
                        <button className={`theme-option ${theme === "system" ? "active" : ""}`} onClick={() => changeTheme("system")}>
                            <div className="theme-preview" style={{ background: "linear-gradient(135deg, #f5f7fa 50%, #1e293b 50%)", color: "#475467" }}>💻</div>
                            System
                        </button>
                    </div>
                </div>

                {/* Notifications Section */}
                <div className="settings-card">
                    <h2 className="settings-title">🔔 Notifications</h2>
                    <div className="toggle-row">
                        <div className="toggle-info">
                            <h4>Email Updates</h4>
                            <p>Get booking status and invoices via email.</p>
                        </div>
                        <label className="switch">
                            <input type="checkbox" checked={emailNotifs} onChange={() => toggleNotif("email")} />
                            <span className="slider"></span>
                        </label>
                    </div>
                    <div className="toggle-row">
                        <div className="toggle-info">
                            <h4>Push Notifications</h4>
                            <p>Get real-time alerts on this device.</p>
                        </div>
                        <label className="switch">
                            <input type="checkbox" checked={pushNotifs} onChange={() => toggleNotif("push")} />
                            <span className="slider"></span>
                        </label>
                    </div>
                </div>

                {/* Danger Zone */}
                <div className="settings-card danger-zone">
                    <h2 className="settings-title">⚠️ Account Session</h2>
                    <p className="muted" style={{ fontSize: 13, marginBottom: 20 }}>
                        Sign out from this device. Your account data and bookings will remain saved.
                    </p>
                    <button className="btn danger" onClick={signOut}>Sign out</button>
                </div>
            </div>

            {saved && <div className="toast">✓ Preferences updated</div>}
        </>
    );
}
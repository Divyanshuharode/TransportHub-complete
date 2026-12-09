"use client";

import { useEffect, useState } from "react";
import { customerApi } from "@/lib/api";

export default function Notifications() {
    const [items, setItems] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const load = () =>
        customerApi.notifications()
            .then(r => setItems(r.data || []))
            .catch(e => setError(e.message))
            .finally(() => setLoading(false));

    useEffect(() => { load(); }, []);

    const mark = async (id) => {
        try {
            await customerApi.markNotificationRead(id);
            load();
        } catch (e) {
            setError(e.message);
        }
    };

    const markAllRead = async () => {
        try {
            const unread = items.filter(x => !x.is_read);
            await Promise.all(unread.map(x => customerApi.markNotificationRead(x.notification_id)));
            load();
        } catch (e) {
            setError(e.message);
        }
    };

    const unreadCount = items.filter(x => !x.is_read).length;

    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const d = new Date(dateStr);
        return d.toLocaleString("en-IN", {
            day: "numeric", month: "short", year: "numeric",
            hour: "2-digit", minute: "2-digit"
        });
    };

    return (
        <>
            <style>{`
                .notif-container {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 16px;
                    overflow: hidden;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.02);
                    transition: background 0.3s ease, border-color 0.3s ease;
                }
                .notif-header {
                    padding: 20px 24px;
                    border-bottom: 1px solid var(--line);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    background: var(--table-th-bg);
                    transition: background 0.3s ease;
                }
                .notif-header h2 {
                    margin: 0;
                    font-size: 16px;
                    font-weight: 800;
                    color: var(--ink);
                }
                .notif-count {
                    background: var(--brand);
                    color: white;
                    font-size: 12px;
                    font-weight: 700;
                    padding: 2px 8px;
                    border-radius: 999px;
                    margin-left: 8px;
                }
                .notif-item {
                    display: flex;
                    gap: 16px;
                    padding: 20px 24px;
                    border-bottom: 1px solid var(--line);
                    transition: 0.2s;
                    position: relative;
                }
                .notif-item:last-child {
                    border-bottom: 0;
                }
                .notif-item:hover {
                    background: var(--bg);
                }
                .notif-item.unread {
                    background: rgba(8,126,120,0.05);
                }
                [data-theme="dark"] .notif-item.unread {
                    background: rgba(8,126,120,0.15);
                }
                .notif-item.unread::before {
                    content: "";
                    position: absolute;
                    left: 0;
                    top: 0;
                    bottom: 0;
                    width: 4px;
                    background: var(--brand);
                }
                .notif-icon {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: var(--bg);
                    display: grid;
                    place-items: center;
                    color: var(--brand);
                    font-size: 18px;
                    flex-shrink: 0;
                    transition: background 0.3s ease;
                }
                .notif-item.unread .notif-icon {
                    background: var(--brand);
                    color: white;
                }
                .notif-content {
                    flex: 1;
                    min-width: 0;
                }
                .notif-title {
                    font-size: 14.5px;
                    font-weight: 700;
                    color: var(--ink);
                    margin: 0 0 4px;
                }
                .notif-msg {
                    font-size: 13.5px;
                    color: var(--muted);
                    margin: 0 0 8px;
                    line-height: 1.5;
                }
                .notif-time {
                    font-size: 12px;
                    color: var(--muted);
                    opacity: 0.8;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }
                .notif-action-btn {
                    background: transparent;
                    border: 1px solid var(--card-border);
                    color: var(--brand);
                    font-size: 12px;
                    font-weight: 600;
                    padding: 6px 12px;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: 0.2s;
                    white-space: nowrap;
                    align-self: flex-start;
                }
                .notif-action-btn:hover {
                    background: var(--brand);
                    color: white;
                    border-color: var(--brand);
                }
                .mark-all-btn {
                    background: transparent; 
                    border: 0; 
                    color: var(--brand); 
                    font-size: 13px; 
                    font-weight: 700; 
                    cursor: pointer;
                }
                .mark-all-btn:hover {
                    text-decoration: underline;
                }
                .empty-state {
                    padding: 60px 20px;
                    text-align: center;
                    color: var(--muted);
                }
                .empty-state span {
                    font-size: 48px;
                    display: block;
                    margin-bottom: 12px;
                    opacity: 0.5;
                }
            `}</style>

            <div className="page-head">
                <div>
                    <div className="eyebrow">UPDATES</div>
                    <h1 style={{ fontSize: 28, margin: "4px 0 8px", fontWeight: 800, color: "var(--ink)" }}>Notifications</h1>
                    <p className="muted" style={{ margin: 0 }}>Booking and account notifications.</p>
                </div>
            </div>

            {error && <div className="notice" style={{ marginBottom: 20 }}>{error}</div>}

            <div className="notif-container">
                <div className="notif-header">
                    <div style={{ display: "flex", alignItems: "center" }}>
                        <h2>Recent Activity</h2>
                        {unreadCount > 0 && <span className="notif-count">{unreadCount} new</span>}
                    </div>
                    {unreadCount > 0 && (
                        <button onClick={markAllRead} className="mark-all-btn">
                            Mark all read
                        </button>
                    )}
                </div>

                {loading && <div className="empty-state">Loading notifications...</div>}

                {!loading && items.map(x => {
                    const isUnread = !x.is_read;
                    return (
                        <div key={x.notification_id} className={`notif-item ${isUnread ? "unread" : ""}`}>
                            <div className="notif-icon">
                                {isUnread ? "🔔" : "📩"}
                            </div>
                            <div className="notif-content">
                                <h3 className="notif-title">{x.title || "TransportHub Update"}</h3>
                                <p className="notif-msg">{x.message}</p>
                                <div className="notif-time">
                                    🕒 {formatDate(x.created_at)}
                                </div>
                            </div>
                            {isUnread && (
                                <button
                                    className="notif-action-btn"
                                    onClick={() => mark(x.notification_id)}
                                >
                                    Mark Read
                                </button>
                            )}
                        </div>
                    );
                })}

                {!loading && !items.length && (
                    <div className="empty-state">
                        <span>📭</span>
                        No notifications yet. We'll let you know when something happens.
                    </div>
                )}
            </div>
        </>
    );
}
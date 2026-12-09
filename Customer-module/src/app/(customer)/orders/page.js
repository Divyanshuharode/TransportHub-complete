"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { customerApi } from "@/lib/api";

const statusMeta = {
    PENDING: { text: "Pending", cls: "pending" },
    ASSIGNED: { text: "Assigned", cls: "assigned" },
    ACCEPTED: { text: "Accepted", cls: "accepted" },
    IN_TRANSIT: { text: "In Transit", cls: "in_transit" },
    DELIVERED: { text: "Delivered", cls: "delivered" },
    CANCELLED: { text: "Cancelled", cls: "cancelled" },
    REJECTED: { text: "Rejected", cls: "rejected" },
};

export default function Orders() {
    const [rows, setRows] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("ALL");

    useEffect(() => {
        customerApi.orders()
            .then(r => setRows(r.data || []))
            .catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    const activeCount = rows.filter(x => ["ASSIGNED", "ACCEPTED", "IN_TRANSIT"].includes(x.status || x.booking_status)).length;
    const deliveredCount = rows.filter(x => (x.status || x.booking_status) === "DELIVERED").length;
    const pendingCount = rows.filter(x => ["PENDING", "ASSIGNED"].includes(x.status || x.booking_status)).length;

    const filtered = rows.filter(r => {
        const status = (r.status || r.booking_status || "PENDING").toUpperCase();
        if (filter !== "ALL" && status !== filter) return false;
        if (search) {
            const text = `${r.booking_number || r.booking_id} ${r.pickup_location} ${r.drop_location}`.toLowerCase();
            if (!text.includes(search.toLowerCase())) return false;
        }
        return true;
    });

    return (
        <>
            <style>{`
                .orders-stats {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                    gap: 16px;
                    margin-bottom: 24px;
                }
                .orders-stat-box {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 12px;
                    padding: 20px;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }
                .orders-stat-box span {
                    font-size: 13px;
                    color: var(--muted);
                    font-weight: 600;
                }
                .orders-stat-box strong {
                    font-size: 26px;
                    color: var(--ink);
                    font-weight: 800;
                    line-height: 1.2;
                }
                .orders-toolbar {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 16px;
                    padding: 16px 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 16px;
                    margin-bottom: 20px;
                }
                .orders-toolbar input {
                    padding: 9px 14px;
                    border: 1px solid var(--input-border);
                    background: var(--input-bg);
                    color: var(--ink);
                    border-radius: 8px;
                    font-size: 13px;
                    width: 260px;
                    outline: none;
                    transition: 0.2s;
                }
                .orders-toolbar input:focus {
                    border-color: var(--brand);
                    box-shadow: 0 0 0 3px rgba(8,126,120,0.2);
                }
                .filter-chips {
                    display: flex;
                    gap: 8px;
                    flex-wrap: wrap;
                }
                .filter-chip {
                    background: transparent;
                    border: 1px solid var(--card-border);
                    padding: 6px 14px;
                    border-radius: 999px;
                    font-size: 12px;
                    font-weight: 700;
                    color: var(--muted);
                    cursor: pointer;
                    transition: 0.2s;
                }
                .filter-chip:hover {
                    background: var(--bg);
                    border-color: var(--brand);
                    color: var(--brand);
                }
                .filter-chip.active {
                    background: var(--brand);
                    border-color: var(--brand);
                    color: white;
                }
                .orders-table-wrapper {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 16px;
                    overflow: hidden;
                }
                .modern-table {
                    width: 100%;
                    border-collapse: collapse;
                    min-width: 700px;
                }
                .modern-table th {
                    text-align: left;
                    padding: 14px 20px;
                    font-size: 11px;
                    text-transform: uppercase;
                    letter-spacing: 0.8px;
                    font-weight: 800;
                    color: var(--muted);
                    background: var(--table-th-bg);
                    border-bottom: 1px solid var(--line);
                }
                .modern-table td {
                    padding: 16px 20px;
                    border-bottom: 1px solid var(--line);
                    font-size: 13.5px;
                    color: var(--ink);
                    vertical-align: middle;
                }
                .modern-table tr:last-child td {
                    border-bottom: 0;
                }
                .modern-table tr {
                    transition: background 0.15s;
                }
                .modern-table tr:hover {
                    background: var(--bg);
                }
                .booking-id-cell {
                    font-weight: 700;
                    color: var(--ink);
                    font-size: 13px;
                }
                .route-cell {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    color: var(--ink);
                }
                .route-arrow {
                    color: var(--muted);
                    font-size: 12px;
                }
                .status {
                    display: inline-flex;
                    padding: 5px 10px;
                    border-radius: 20px;
                    font-size: 11px;
                    font-weight: 800;
                    text-transform: uppercase;
                    letter-spacing: 0.3px;
                }
                .status.pending { background: #fff4e5; color: #b54708; }
                .status.assigned { background: #e6f0fb; color: #2b6cb0; }
                .status.accepted { background: #e6f0fb; color: #2b6cb0; }
                .status.in_transit { background: #eaf2ff; color: #175cd3; }
                .status.delivered { background: #e8f7ef; color: #067647; }
                .status.cancelled, .status.rejected { background: #feeceb; color: #b42318; }
                .details-btn {
                    font-size: 12.5px;
                    font-weight: 700;
                    color: var(--brand);
                    text-decoration: none;
                    padding: 6px 12px;
                    border-radius: 8px;
                    border: 1px solid var(--card-border);
                    transition: 0.2s;
                    white-space: nowrap;
                }
                .details-btn:hover {
                    background: var(--brand);
                    color: white;
                    border-color: var(--brand);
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
                @media (max-width: 700px) {
                    .orders-toolbar { flex-direction: column; align-items: stretch; }
                    .orders-toolbar input { width: 100%; }
                }
            `}</style>

            <div className="page-head">
                <div>
                    <div className="eyebrow">YOUR SHIPMENTS</div>
                    <h1 style={{ fontSize: 28, margin: "4px 0 8px", fontWeight: 800, color: "var(--ink)" }}>My Orders</h1>
                    <p className="muted" style={{ margin: 0 }}>Review your bookings and their latest status.</p>
                </div>
                <Link className="btn" href="/book">＋ New Booking</Link>
            </div>

            <div className="orders-stats">
                <div className="orders-stat-box">
                    <span>Total Bookings</span>
                    <strong>{rows.length}</strong>
                </div>
                <div className="orders-stat-box">
                    <span>In Progress</span>
                    <strong>{activeCount}</strong>
                </div>
                <div className="orders-stat-box">
                    <span>Delivered</span>
                    <strong>{deliveredCount}</strong>
                </div>
                <div className="orders-stat-box">
                    <span>Pending</span>
                    <strong>{pendingCount}</strong>
                </div>
            </div>

            <div className="orders-toolbar">
                <div className="filter-chips">
                    {[
                        ["ALL", "All"],
                        ["PENDING", "Pending"],
                        ["IN_TRANSIT", "In Transit"],
                        ["DELIVERED", "Delivered"],
                        ["CANCELLED", "Cancelled"],
                    ].map(([val, label]) => (
                        <button
                            key={val}
                            className={`filter-chip ${filter === val ? "active" : ""}`}
                            onClick={() => setFilter(val)}
                        >
                            {label}
                        </button>
                    ))}
                </div>
                <input
                    type="text"
                    placeholder="🔍 Search booking, route..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            <div className="orders-table-wrapper">
                {error && <div className="notice" style={{ margin: 16 }}>{error}</div>}

                <div style={{ overflowX: "auto" }}>
                    <table className="modern-table">
                        <thead>
                            <tr>
                                <th>Booking ID</th>
                                <th>Route</th>
                                <th>Date</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(r => {
                                const status = (r.status || r.booking_status || "PENDING").toUpperCase();
                                const meta = statusMeta[status] || { text: status, cls: "" };
                                return (
                                    <tr key={r.booking_id}>
                                        <td className="booking-id-cell">{r.booking_number || r.booking_id}</td>
                                        <td>
                                            <div className="route-cell">
                                                <span>{r.pickup_location}</span>
                                                <span className="route-arrow">→</span>
                                                <span>{r.drop_location}</span>
                                            </div>
                                        </td>
                                        <td>
                                            {r.created_at
                                                ? new Date(r.created_at).toLocaleDateString("en-IN", {
                                                    day: "numeric", month: "short", year: "numeric"
                                                })
                                                : "—"}
                                        </td>
                                        <td style={{ fontWeight: 700, color: "var(--ink)" }}>
                                            {r.total_amount ? `₹${r.total_amount}` : "—"}
                                        </td>
                                        <td>
                                            <span className={`status ${meta.cls}`}>{meta.text}</span>
                                        </td>
                                        <td>
                                            <Link href={`/orders/${r.booking_id}`} className="details-btn">
                                                Details →
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {loading && <div className="empty-state">Loading bookings...</div>}

                {!loading && !filtered.length && (
                    <div className="empty-state">
                        <span>📦</span>
                        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>
                            {search || filter !== "ALL" ? "No matching bookings" : "No bookings yet"}
                        </div>
                        <div style={{ fontSize: 13, marginBottom: 16 }}>
                            {search || filter !== "ALL"
                                ? "Try changing filters or search."
                                : "Create your first transport booking."}
                        </div>
                        {(!search && filter === "ALL") && (
                            <Link className="btn" href="/book">Book Transport</Link>
                        )}
                    </div>
                )}
            </div>
        </>
    );
}
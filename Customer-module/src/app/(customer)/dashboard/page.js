"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCustomerStore } from "@/store/customer.store";
import { customerApi } from "@/lib/api";

const statusColor = {
    PENDING: "pending",
    ASSIGNED: "assigned",
    ACCEPTED: "accepted",
    IN_TRANSIT: "in_transit",
    DELIVERED: "delivered",
    CANCELLED: "cancelled",
};

export default function Dashboard() {
    const customer = useCustomerStore(s => s.customer);
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        customerApi.orders()
            .then(r => setRows(r.data || []))
            .catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    const active = rows.filter(x => ["ASSIGNED", "ACCEPTED", "IN_TRANSIT"].includes(x.status)).length;
    const delivered = rows.filter(x => x.status === "DELIVERED").length;
    const pending = rows.filter(x => ["PENDING", "ASSIGNED"].includes(x.status)).length;

    const stats = [
        ["Total Bookings", rows.length, "▦", "#087e78", "#e8f4f3"],
        ["In Progress", active, "⇄", "#2b6cb0", "#e6f0fb"],
        ["Delivered", delivered, "✓", "#2f855a", "#e7f6ed"],
        ["Pending", pending, "◷", "#b7791f", "#fef6e0"],
    ];

    return (
        <>
            {/* Main Container ko width: 100% diya hai */}
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24 }}>

                {/* Header */}
                <div className="page-head" style={{ margin: 0 }}>
                    <div>
                        <div className="eyebrow">OVERVIEW</div>
                        <h1 style={{ fontSize: 28, margin: "4px 0 8px", fontWeight: 800 }}>Dashboard</h1>
                        <p className="muted" style={{ margin: 0 }}>Your transport activity at a glance.</p>
                    </div>
                    <Link className="btn" href="/book">＋ New Booking</Link>
                </div>

                {error && <div className="notice">{error}</div>}

                {/* Stats Grid - flex: 1 lagaya hai taaki pure space mein failein */}
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap", width: "100%" }}>
                    {stats.map(([label, value, icon, color, bg]) => (
                        <div
                            className="card"
                            key={label}
                            style={{
                                flex: 1,
                                minWidth: 200,
                                display: "flex",
                                flexDirection: "column",
                                gap: 16,
                                padding: "20px 24px"
                            }}
                        >
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                                <span className="muted" style={{ fontSize: 13, fontWeight: 600 }}>{label}</span>
                                <div style={{ width: 36, height: 36, borderRadius: 10, background: bg, color: color, display: "grid", placeItems: "center", fontSize: 18 }}>
                                    {icon}
                                </div>
                            </div>
                            <strong style={{ fontSize: 32, margin: 0, lineHeight: 1 }}>
                                {loading ? "..." : value}
                            </strong>
                        </div>
                    ))}
                </div>

                {/* Recent Bookings */}
                <div className="card" style={{ padding: "24px 28px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Recent bookings</h2>
                        <Link href="/orders" style={{ color: "var(--brand)", fontWeight: 700, fontSize: 13 }}>
                            View all →
                        </Link>
                    </div>

                    {loading && <div className="empty">Loading...</div>}

                    {!loading && rows.slice(0, 5).map(r => (
                        <div key={r.booking_id} style={{ padding: "16px 0", borderBottom: "1px solid var(--line)" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                                <div>
                                    <b style={{ fontSize: 15 }}>{r.booking_number}</b>
                                    <p className="muted" style={{ margin: "4px 0 0", fontSize: 13.5 }}>
                                        {r.pickup_location} → {r.drop_location}
                                    </p>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                    <span className={`status ${statusColor[r.status] || ""}`} style={{ textTransform: "uppercase" }}>
                                        {r.status}
                                    </span>
                                    <Link href={`/orders/${r.booking_id}`} className="btn ghost" style={{ padding: "6px 14px", fontSize: 12 }}>
                                        Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                    {!loading && !rows.length && (
                        <div className="empty">No bookings yet. Create your first transport booking.</div>
                    )}
                </div>

                {/* Welcome Banner */}
                <div style={{ background: "linear-gradient(135deg, #087e78, #075e59)", borderRadius: 16, padding: "24px 28px", color: "white", marginTop: 8 }}>
                    <h2 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 700 }}>
                        Welcome{customer?.customer_name ? `, ${customer.customer_name}` : " to TransportHub"} 👋
                    </h2>
                    <p style={{ margin: 0, fontSize: 14, color: "#b2e3df" }}>
                        Create a booking, monitor its status and manage your saved addresses from this portal.
                    </p>
                </div>
            </div>
        </>
    );
}
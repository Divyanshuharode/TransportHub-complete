"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { useParams, useRouter } from "next/navigation";
import { customerApi } from "@/lib/api";

const statusColor = {
    PENDING: { text: "Pending", cls: "pending", icon: "◷" },
    ASSIGNED: { text: "Assigned", cls: "assigned", icon: "👤" },
    ACCEPTED: { text: "Accepted", cls: "accepted", icon: "✔" },
    IN_TRANSIT: { text: "In Transit", cls: "in_transit", icon: "🚚" },
    DELIVERED: { text: "Delivered", cls: "delivered", icon: "✅" },
    CANCELLED: { text: "Cancelled", cls: "cancelled", icon: "✖" },
};

export default function OrderDetails() {
    const { id } = useParams();
    const router = useRouter();
    const [data, setData] = useState(null);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const [payBusy, setPayBusy] = useState(false);

    const load = () =>
        customerApi.order(id)
            .then(r => setData(r.data))
            .catch(e => setError(e.message));

    useEffect(() => { if (id) load(); }, [id]);

    const payNow = async () => {
        setPayBusy(true);
        setError("");
        try {
            if (!window.Razorpay) throw new Error("Payment checkout is still loading. Please try again.");
            const order = await customerApi.createPaymentOrder(id);
            const options = {
                key: order.data.key_id,
                amount: order.data.amount,
                currency: order.data.currency,
                name: "TransportHub",
                description: `Booking ${data.booking_number}`,
                order_id: order.data.order_id,
                handler: async response => {
                    try {
                        await customerApi.verifyPayment(id, response);
                        await load();
                    } catch (e) { setError(e.message); }
                    finally { setPayBusy(false); }
                },
                modal: { ondismiss: () => setPayBusy(false) },
                theme: { color: "#087e78" }
            };
            const checkout = new window.Razorpay(options);
            checkout.on("payment.failed", response => {
                setError(response.error?.description || "Payment failed");
                setPayBusy(false);
            });
            checkout.open();
        } catch (e) { setError(e.message); setPayBusy(false); }
    };

    const cancel = async () => {
        if (!confirm("Cancel this booking?")) return;
        setBusy(true);
        try {
            await customerApi.cancelOrder(id);
            await load();
        } catch (e) {
            setError(e.message);
        } finally {
            setBusy(false);
        }
    };

    if (!data) return <div className="card empty">{error || "Loading booking details..."}</div>;

    const st = statusColor[data.status] || { text: data.status, cls: "", icon: "●" };

    return (
        <>
            <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
            <style>{`
                .order-layout {
                    display: grid;
                    grid-template-columns: 1fr 380px;
                    gap: 24px;
                    align-items: start;
                }
                .order-card {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 16px;
                    padding: 28px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.02);
                    margin-bottom: 20px;
                }
                .order-card h2 {
                    font-size: 16px;
                    font-weight: 800;
                    color: var(--ink);
                    margin: 0 0 20px;
                    padding-bottom: 12px;
                    border-bottom: 1px solid var(--line);
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .route-visual {
                    display: flex;
                    flex-direction: column;
                    gap: 0;
                    margin-bottom: 20px;
                }
                .route-point {
                    display: flex;
                    gap: 16px;
                }
                .route-line {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    width: 24px;
                }
                .route-dot {
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    background: var(--brand);
                    border: 3px solid #dff2ef;
                    z-index: 1;
                }
                .route-dot.end {
                    background: #b42318;
                    border-color: #feeceb;
                }
                .route-connector {
                    width: 2px;
                    flex: 1;
                    background: var(--line);
                    margin: 4px 0;
                    min-height: 30px;
                }
                .route-info {
                    padding-bottom: 20px;
                }
                .route-info strong {
                    font-size: 12px;
                    text-transform: uppercase;
                    color: var(--muted);
                    letter-spacing: 0.5px;
                }
                .route-info p {
                    margin: 4px 0 0;
                    font-size: 14px;
                    color: var(--ink);
                    font-weight: 600;
                    line-height: 1.4;
                }
                .detail-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 12px 0;
                    border-bottom: 1px dashed var(--line);
                    font-size: 14px;
                }
                .detail-row:last-child {
                    border-bottom: 0;
                }
                .detail-row span:first-child {
                    color: var(--muted);
                    font-weight: 500;
                }
                .detail-row span:last-child {
                    color: var(--ink);
                    font-weight: 700;
                }
                .status-badge-lg {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    padding: 8px 16px;
                    border-radius: 999px;
                    font-size: 13px;
                    font-weight: 800;
                    background: var(--table-th-bg);
                    color: var(--muted);
                }
                .status-badge-lg.pending { background: #fff4e5; color: #b54708; }
                .status-badge-lg.assigned { background: #e6f0fb; color: #2b6cb0; }
                .status-badge-lg.accepted { background: #e6f0fb; color: #2b6cb0; }
                .status-badge-lg.in_transit { background: #eaf2ff; color: #175cd3; }
                .status-badge-lg.delivered { background: #e8f7ef; color: #067647; }
                .status-badge-lg.cancelled { background: #feeceb; color: #b42318; }
                .timeline {
                    position: relative;
                    padding-left: 24px;
                    margin: 0;
                    list-style: none;
                }
                .timeline::before {
                    content: "";
                    position: absolute;
                    left: 7px;
                    top: 6px;
                    bottom: 6px;
                    width: 2px;
                    background: var(--line);
                }
                .timeline-item {
                    position: relative;
                    padding-bottom: 24px;
                }
                .timeline-item:last-child {
                    padding-bottom: 0;
                }
                .timeline-item::before {
                    content: "";
                    position: absolute;
                    left: -24px;
                    top: 2px;
                    width: 14px;
                    height: 14px;
                    border-radius: 50%;
                    background: var(--card-bg);
                    border: 3px solid var(--brand);
                    box-shadow: 0 0 0 3px var(--bg);
                }
                .timeline-item:first-child::before {
                    background: var(--brand);
                }
                .timeline-status {
                    font-size: 13px;
                    font-weight: 800;
                    color: var(--ink);
                    margin: 0 0 4px;
                }
                .timeline-desc {
                    font-size: 13px;
                    color: var(--muted);
                    margin: 0 0 4px;
                }
                .timeline-time {
                    font-size: 11px;
                    color: var(--muted);
                    opacity: 0.7;
                }
                .price-tag {
                    font-size: 28px;
                    font-weight: 800;
                    color: var(--brand);
                    margin: 8px 0 16px;
                }
                @media (max-width: 900px) {
                    .order-layout { grid-template-columns: 1fr; }
                }
            `}</style>

            <div className="page-head">
                <div>
                    <div className="eyebrow">BOOKING DETAILS</div>
                    <h1 style={{ fontSize: 28, margin: "4px 0 8px", fontWeight: 800, color: "var(--ink)" }}>
                        Order #{data.booking_number || id}
                    </h1>
                    <p className="muted" style={{ margin: 0 }}>
                        Created on {data.created_at ? new Date(data.created_at).toLocaleDateString("en-IN", { day: 'numeric', month: 'long', year: 'numeric' }) : "—"}
                    </p>
                </div>
                <Link className="btn ghost" href="/orders">← Back to orders</Link>
            </div>

            {error && <div className="notice" style={{ marginBottom: 20 }}>{error}</div>}

            <div className="order-layout">
                <div>
                    <div className="order-card">
                        <h2>📍 Shipment Route</h2>
                        <div className="route-visual">
                            <div className="route-point">
                                <div className="route-line">
                                    <div className="route-dot" />
                                    <div className="route-connector" />
                                </div>
                                <div className="route-info">
                                    <strong>Pickup Location</strong>
                                    <p>{data.pickup_location}</p>
                                </div>
                            </div>
                            <div className="route-point">
                                <div className="route-line">
                                    <div className="route-dot end" />
                                </div>
                                <div className="route-info" style={{ paddingBottom: 0 }}>
                                    <strong>Drop Location</strong>
                                    <p>{data.drop_location}</p>
                                </div>
                            </div>
                        </div>

                        <div className="detail-row">
                            <span>Goods Type</span>
                            <span>{data.goods_type || "—"}</span>
                        </div>
                        <div className="detail-row">
                            <span>Quantity</span>
                            <span>{data.quantity || "—"}</span>
                        </div>
                        <div className="detail-row">
                            <span>Truck Type</span>
                            <span>{data.truck_type || "—"}</span>
                        </div>
                        <div className="detail-row">
                            <span>Pickup Date</span>
                            <span>{data.pickup_date ? new Date(data.pickup_date).toLocaleDateString() : "—"}</span>
                        </div>
                    </div>

                    <div className="order-card">
                        <h2>🕒 Status History</h2>
                        {data.status_history && data.status_history.length > 0 ? (
                            <ul className="timeline">
                                {data.status_history.map((x, i) => (
                                    <li key={i} className="timeline-item">
                                        <p className="timeline-status">{x.status}</p>
                                        <p className="timeline-desc">{x.description}</p>
                                        <span className="timeline-time">
                                            {new Date(x.created_at).toLocaleString("en-IN", {
                                                day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                                            })}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="muted" style={{ fontSize: 13 }}>No status updates yet.</p>
                        )}
                    </div>
                </div>

                <div>
                    <div className="order-card" style={{ position: "sticky", top: 20 }}>
                        <h2>💳 Booking Summary</h2>

                        <div style={{ textAlign: "center", marginBottom: 20 }}>
                            <span className={`status-badge-lg ${st.cls}`}>
                                {st.icon} {st.text}
                            </span>
                        </div>

                        <div style={{ textAlign: "center", marginBottom: 24 }}>
                            <p style={{ fontSize: 12, color: "var(--muted)", margin: 0 }}>Total Amount</p>
                            <div className="price-tag">
                                {data.total_amount ? `₹${data.total_amount}` : "Pending"}
                            </div>
                        </div>

                        <div className="detail-row">
                            <span>Booking ID</span>
                            <span style={{ fontSize: 12 }}>{data.booking_number || id}</span>
                        </div>
                        <div className="detail-row">
                            <span>Payment Status</span>
                            <span>{data.payment_status || "Pending"}</span>
                        </div>

                        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
                            <Link className="btn" href={`/track/${id}`} style={{ justifyContent: "center" }}>
                                📍 Track Booking
                            </Link>

                            {Number(data.total_amount) > 0 && data.payment_status !== "PAID" && !["CANCELLED", "DELIVERED"].includes(data.status) && (
                                <button className="btn" disabled={payBusy} onClick={payNow} style={{ justifyContent: "center" }}>
                                    {payBusy ? "Opening secure checkout..." : `Pay ₹${data.total_amount}`}
                                </button>
                            )}

                            {["PENDING", "ASSIGNED"].includes(data.status) && (
                                <button
                                    className="btn ghost"
                                    disabled={busy}
                                    onClick={cancel}
                                    style={{ color: "#b42318", borderColor: "#fecaca", justifyContent: "center" }}
                                >
                                    {busy ? "Cancelling..." : "✖ Cancel Booking"}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
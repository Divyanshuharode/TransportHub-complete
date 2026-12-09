"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { customerApi } from "@/lib/api";

export default function BookTransport() {
    const [form, setForm] = useState({
        pickup_location: "",
        drop_location: "",
        goods_type: "",
        quantity: "",
        truck_type: "",
        pickup_date: new Date().toISOString().slice(0, 10),
        notes: "",
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const swapLocations = () => {
        setForm({
            ...form,
            pickup_location: form.drop_location,
            drop_location: form.pickup_location,
        });
    };

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const r = await customerApi.createBooking(form);
            router.push(`/orders/${r.data.booking_id}?created=1`);
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <style>{`
                .booking-card {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 16px;
                    padding: 32px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.03);
                }
                .booking-section-title {
                    font-size: 16px;
                    font-weight: 800;
                    color: var(--ink);
                    margin: 0 0 24px;
                    padding-bottom: 12px;
                    border-bottom: 1px solid var(--line);
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .route-grid {
                    display: grid;
                    grid-template-columns: 1fr auto 1fr;
                    align-items: center;
                    gap: 16px;
                    margin-bottom: 32px;
                    background: var(--bg);
                    padding: 20px;
                    border-radius: 12px;
                    border: 1px dashed var(--line);
                }
                .swap-btn {
                    width: 44px;
                    height: 44px;
                    border-radius: 50%;
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    display: grid;
                    place-items: center;
                    cursor: pointer;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                    transition: all 0.3s ease;
                    color: var(--brand);
                    font-size: 20px;
                }
                .swap-btn:hover {
                    transform: rotate(180deg) scale(1.05);
                    background: var(--brand);
                    color: #fff;
                    border-color: var(--brand);
                }
                .booking-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
                    gap: 20px;
                    margin-bottom: 24px;
                }
                .span-2 {
                    grid-column: 1 / -1;
                }
                .booking-field label {
                    font-size: 13px;
                    font-weight: 700;
                    color: var(--input-label);
                    margin-bottom: 8px;
                    display: block;
                }
                .booking-field input, 
                .booking-field select, 
                .booking-field textarea {
                    width: 100%;
                    padding: 12px 16px;
                    background: var(--input-bg);
                    color: var(--ink);
                    border: 1px solid var(--input-border);
                    border-radius: 10px;
                    font-size: 14px;
                    transition: all 0.2s;
                }
                .booking-field input:focus, 
                .booking-field select:focus, 
                .booking-field textarea:focus {
                    border-color: var(--brand);
                    box-shadow: 0 0 0 4px rgba(8,126,120,0.15);
                    outline: none;
                }
                /* Fix for date icon in dark mode */
                [data-theme="dark"] input[type="date"]::-webkit-calendar-picker-indicator {
                    filter: invert(1);
                    opacity: 0.6;
                    cursor: pointer;
                }
                .info-box {
                    background: var(--bg);
                    border: 1px solid var(--line);
                    border-left: 4px solid var(--brand);
                    border-radius: 8px;
                    padding: 20px;
                    margin-bottom: 24px;
                }
                .info-box strong {
                    color: var(--brand);
                    font-size: 14px;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    margin-bottom: 6px;
                }
                .info-box p {
                    margin: 0;
                    font-size: 13.5px;
                    color: var(--muted);
                    line-height: 1.6;
                }
            `}</style>

            <div className="page-head">
                <div>
                    <div className="eyebrow">NEW REQUEST</div>
                    <h1 style={{ color: "var(--ink)" }}>Book goods transport</h1>
                    <p className="muted">Enter your shipment details to create a booking request.</p>
                </div>
                <span className="pill">Step 1 of 1</span>
            </div>

            <form className="booking-card" onSubmit={submit}>

                {/* Route Details */}
                <h2 className="booking-section-title">📍 Route Details</h2>
                <div className="route-grid">
                    <div className="booking-field" style={{ margin: 0 }}>
                        <label>Pickup Location *</label>
                        <textarea
                            name="pickup_location"
                            required
                            rows="2"
                            value={form.pickup_location}
                            onChange={change}
                            placeholder="Enter pickup address / city"
                            style={{ resize: "none" }}
                        />
                    </div>
                    <button type="button" className="swap-btn" onClick={swapLocations} title="Swap Locations">
                        ⇄
                    </button>
                    <div className="booking-field" style={{ margin: 0 }}>
                        <label>Drop Location *</label>
                        <textarea
                            name="drop_location"
                            required
                            rows="2"
                            value={form.drop_location}
                            onChange={change}
                            placeholder="Enter delivery address / city"
                            style={{ resize: "none" }}
                        />
                    </div>
                </div>

                {/* Goods Details */}
                <h2 className="booking-section-title">📦 Goods & Schedule</h2>
                <div className="booking-grid">
                    <div className="booking-field">
                        <label>Goods Category</label>
                        <select name="goods_type" value={form.goods_type} onChange={change}>
                            <option value="">Select goods category</option>
                            <option>Construction material</option>
                            <option>Agricultural goods</option>
                            <option>Industrial goods</option>
                            <option>Furniture and household</option>
                            <option>Other</option>
                        </select>
                    </div>

                    <div className="booking-field">
                        <label>Quantity / Weight (tonnes) *</label>
                        <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            required
                            name="quantity"
                            value={form.quantity}
                            onChange={change}
                            placeholder="e.g. 2 tonnes"
                        />
                    </div>

                    <div className="booking-field">
                        <label>Pickup Date *</label>
                        <input
                            type="date"
                            name="pickup_date"
                            min={new Date().toISOString().slice(0, 10)}
                            required
                            value={form.pickup_date}
                            onChange={change}
                        />
                    </div>

                    <div className="booking-field">
                        <label>Preferred Truck Type</label>
                        <select name="truck_type" value={form.truck_type} onChange={change}>
                            <option value="">Choose truck (optional)</option>
                            <option>Mini Truck</option>
                            <option>Pickup</option>
                            <option>Medium Truck</option>
                            <option>Heavy Truck</option>
                        </select>
                    </div>

                    <div className="booking-field span-2">
                        <label>Additional Instructions</label>
                        <input
                            name="notes"
                            value={form.notes}
                            onChange={change}
                            placeholder="Any handling instructions (e.g. fragile, keep upright)"
                        />
                    </div>
                </div>

                <div className="info-box">
                    <strong>💡 How it works?</strong>
                    <p>
                        Booking will be created as a request. Final price and transporter assignment
                        will be confirmed by TransportHub shortly after submission.
                    </p>
                </div>

                {error && <div className="notice" style={{ marginBottom: 20 }}>{error}</div>}

                <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, marginTop: 10 }}>
                    <button type="reset" className="btn ghost">Clear Form</button>
                    <button className="btn" disabled={loading} style={{ padding: "12px 28px" }}>
                        {loading ? "Creating..." : "Create Booking →"}
                    </button>
                </div>

            </form>
        </>
    );
}
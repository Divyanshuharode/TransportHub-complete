"use client";

import { useState } from "react";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import { customerApi } from "@/lib/api";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [sent, setSent] = useState(false);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        try {
            await customerApi.contact(form);
            setSent(true);
        } catch (e) {
            setError(e.message);
        } finally {
            setBusy(false);
        }
    };

    return (
        <>
            <style>{`
                .contact-hero {
                    background: linear-gradient(135deg, #0c2634 0%, #075e59 100%);
                    color: white;
                    padding: 70px 0;
                    text-align: center;
                }
                .contact-hero h1 {
                    font-size: clamp(32px, 5vw, 48px);
                    margin: 12px 0;
                    letter-spacing: -1px;
                }
                .contact-hero p {
                    color: #d4e7e6;
                    font-size: 17px;
                    max-width: 600px;
                    margin: 0 auto;
                    line-height: 1.7;
                }

                .contact-layout {
                    display: grid;
                    grid-template-columns: 1fr 1.5fr;
                    gap: 50px;
                    margin-top: -40px;
                    position: relative;
                    z-index: 10;
                    margin-bottom: 80px;
                }

                .contact-info {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 20px;
                    padding: 40px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.08);
                }
                .contact-info h3 {
                    font-size: 20px;
                    color: var(--ink);
                    margin-top: 0;
                    margin-bottom: 24px;
                }
                .info-item {
                    display: flex;
                    align-items: flex-start;
                    gap: 16px;
                    margin-bottom: 24px;
                }
                .info-item:last-child { margin-bottom: 0; }
                .info-icon {
                    width: 44px;
                    height: 44px;
                    border-radius: 12px;
                    background: rgba(8,126,120,0.1);
                    color: var(--brand);
                    display: grid;
                    place-items: center;
                    font-size: 20px;
                    flex-shrink: 0;
                }
                .info-item h4 {
                    margin: 0 0 4px;
                    font-size: 14px;
                    color: var(--ink);
                }
                .info-item p {
                    margin: 0;
                    font-size: 13px;
                    color: var(--muted);
                    line-height: 1.5;
                }

                .contact-form-card {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 20px;
                    padding: 40px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.05);
                }
                .contact-form-card h2 {
                    font-size: 24px;
                    color: var(--ink);
                    margin-top: 0;
                    margin-bottom: 24px;
                }
                .contact-form-card .field label {
                    color: var(--input-label);
                }
                .contact-form-card .field input,
                .contact-form-card .field textarea {
                    background: var(--input-bg);
                    color: var(--ink);
                    border-color: var(--input-border);
                    padding: 14px;
                }
                .contact-form-card .field input:focus,
                .contact-form-card .field textarea:focus {
                    border-color: var(--brand);
                    box-shadow: 0 0 0 3px rgba(8,126,120,0.1);
                }

                .success-card {
                    text-align: center;
                    padding: 40px 20px;
                }
                .success-icon {
                    width: 70px;
                    height: 70px;
                    border-radius: 50%;
                    background: rgba(47,133,90,0.1);
                    color: #2f855a;
                    display: grid;
                    place-items: center;
                    font-size: 32px;
                    margin: 0 auto 20px;
                }
                .success-card h2 {
                    color: var(--ink);
                    margin-bottom: 8px;
                }
                .success-card p {
                    color: var(--muted);
                    margin-bottom: 24px;
                }

                @media (max-width: 900px) {
                    .contact-layout {
                        grid-template-columns: 1fr;
                        margin-top: 20px;
                    }
                }
            `}</style>

            <PublicHeader />

            <main>
                {/* Hero */}
                <section className="contact-hero">
                    <div className="container">
                        <div className="eyebrow" style={{ color: "#9be4dc" }}>CONTACT US</div>
                        <h1>How can we help?</h1>
                        <p>Have a question, feedback, or need support? Our team is here to assist you every step of the way.</p>
                    </div>
                </section>

                {/* Main Layout */}
                <div className="container">
                    <div className="contact-layout">

                        {/* Left Side - Info */}
                        <div className="contact-info">
                            <h3>Get in touch</h3>
                            <div className="info-item">
                                <div className="info-icon">📍</div>
                                <div>
                                    <h4>Our Location</h4>
                                    <p>123 Transport Street, City Center<br />New Delhi, India 110001</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <div className="info-icon">📞</div>
                                <div>
                                    <h4>Phone Support</h4>
                                    <p>+91 98765 43210<br />Mon-Fri, 9am - 6pm</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <div className="info-icon">✉️</div>
                                <div>
                                    <h4>Email Us</h4>
                                    <p>support@transporthub.com<br />We reply within 24 hours</p>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Form */}
                        <div className="contact-form-card">
                            {sent ? (
                                <div className="success-card">
                                    <div className="success-icon">✓</div>
                                    <h2>Message Sent!</h2>
                                    <p>Thanks for reaching out. We'll get back to you as soon as possible.</p>
                                    <button
                                        className="btn"
                                        onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }}
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h2>Send us a message</h2>
                                    {error && <div className="notice" style={{ marginBottom: 20 }}>{error}</div>}
                                    <form onSubmit={submit}>
                                        <div className="field">
                                            <label>Your name</label>
                                            <input name="name" required value={form.name} onChange={change} placeholder="John Doe" />
                                        </div>
                                        <div className="field">
                                            <label>Email Address</label>
                                            <input name="email" type="email" required value={form.email} onChange={change} placeholder="john@example.com" />
                                        </div>
                                        <div className="field">
                                            <label>Message</label>
                                            <textarea name="message" rows="5" required value={form.message} onChange={change} placeholder="Tell us how we can help..." />
                                        </div>
                                        <button className="btn" disabled={busy} style={{ width: "100%", padding: "14px" }}>
                                            {busy ? "Sending..." : "Send Message →"}
                                        </button>
                                    </form>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <PublicFooter />
        </>
    );
}
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { customerApi } from "@/lib/api";

export default function Register() {
    const [form, setForm] = useState({
        customer_name: "",
        email: "",
        mobile_number: "",
        password: "",
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            await customerApi.register(form);
            router.push("/login?registered=1");
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <style>{`
                .auth-wrap-modern {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    min-height: 100vh;
                    background: var(--bg);
                }
                
                .auth-aside-modern {
                    background: linear-gradient(135deg, #0c2634 0%, #075e59 100%);
                    padding: 60px;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    position: relative;
                    overflow: hidden;
                }
                .auth-aside-modern::before {
                    content: "";
                    position: absolute;
                    top: -10%;
                    right: -10%;
                    width: 400px;
                    height: 400px;
                    background: rgba(255,255,255,0.03);
                    border-radius: 50%;
                }
                .auth-aside-modern::after {
                    content: "";
                    position: absolute;
                    bottom: -10%;
                    left: -10%;
                    width: 300px;
                    height: 300px;
                    background: rgba(8,126,120,0.2);
                    border-radius: 50%;
                    filter: blur(40px);
                }
                .auth-brand {
                    font-size: 26px;
                    font-weight: 900;
                    color: white;
                    text-decoration: none;
                    letter-spacing: -0.5px;
                    position: relative;
                    z-index: 10;
                }
                .auth-brand span { color: #4dd8c8; }
                .auth-content {
                    position: relative;
                    z-index: 10;
                }
                .auth-content h1 {
                    font-size: 42px;
                    line-height: 1.1;
                    color: white;
                    margin: 16px 0;
                    letter-spacing: -1px;
                }
                .auth-content p {
                    color: #d4e7e6;
                    line-height: 1.7;
                    font-size: 16px;
                    max-width: 400px;
                }
                .auth-benefits {
                    margin-top: 40px;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                    position: relative;
                    z-index: 10;
                }
                .benefit-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    color: #d4e7e6;
                    font-size: 14px;
                }
                .benefit-icon {
                    width: 32px;
                    height: 32px;
                    border-radius: 8px;
                    background: rgba(8,126,120,0.3);
                    color: #4dd8c8;
                    display: grid;
                    place-items: center;
                    font-size: 16px;
                    flex-shrink: 0;
                }
                .auth-footer-text {
                    color: #7fb3ae;
                    font-size: 13px;
                    position: relative;
                    z-index: 10;
                }

                .auth-main-modern {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 40px;
                }
                .auth-box-modern {
                    width: 100%;
                    max-width: 440px;
                }
                .auth-box-modern h1 {
                    font-size: 30px;
                    color: var(--ink);
                    margin: 8px 0;
                    letter-spacing: -0.5px;
                }
                .auth-box-modern .muted {
                    color: var(--muted);
                    margin-bottom: 32px;
                }
                
                .input-group {
                    position: relative;
                    margin-bottom: 20px;
                }
                .input-group label {
                    display: block;
                    font-size: 13px;
                    font-weight: 700;
                    color: var(--input-label);
                    margin-bottom: 8px;
                }
                .input-wrapper {
                    position: relative;
                }
                .input-icon {
                    position: absolute;
                    left: 14px;
                    top: 50%;
                    transform: translateY(-50%);
                    color: var(--muted);
                    font-size: 16px;
                }
                .input-wrapper input {
                    width: 100%;
                    padding: 14px 14px 14px 42px;
                    border: 1px solid var(--input-border);
                    border-radius: 10px;
                    background: var(--input-bg);
                    color: var(--ink);
                    font-size: 14px;
                    transition: all 0.2s;
                }
                .input-wrapper input:focus {
                    border-color: var(--brand);
                    box-shadow: 0 0 0 4px rgba(8,126,120,0.15);
                    outline: none;
                }

                .login-btn {
                    width: 100%;
                    padding: 14px;
                    font-size: 16px;
                    border-radius: 10px;
                    margin-top: 10px;
                }

                @media (max-width: 900px) {
                    .auth-wrap-modern { grid-template-columns: 1fr; }
                    .auth-aside-modern { display: none; }
                    .auth-main-modern { padding: 24px; }
                }
            `}</style>

            <div className="auth-wrap-modern">
                <aside className="auth-aside-modern">
                    <Link className="auth-brand" href="/">
                        Transport<span>Hub</span>
                    </Link>

                    <div className="auth-content">
                        <div className="eyebrow" style={{ color: "#9be4dc" }}>GET STARTED</div>
                        <h1>Your next shipment starts here.</h1>
                        <p>Create your account and manage goods transportation in a simpler way.</p>

                        <div className="auth-benefits">
                            <div className="benefit-item">
                                <div className="benefit-icon">✓</div>
                                <span>Free account creation</span>
                            </div>
                            <div className="benefit-item">
                                <div className="benefit-icon">⚡</div>
                                <span>Book transport in minutes</span>
                            </div>
                            <div className="benefit-item">
                                <div className="benefit-icon">📱</div>
                                <span>Track shipments on the go</span>
                            </div>
                        </div>
                    </div>

                    <small className="auth-footer-text">© {new Date().getFullYear()} TransportHub</small>
                </aside>

                <main className="auth-main-modern">
                    <form className="auth-box-modern" onSubmit={submit}>
                        <div className="eyebrow">CUSTOMER REGISTRATION</div>
                        <h1>Create your account</h1>
                        <p className="muted">Fill in your basic details to register.</p>

                        {error && <div className="notice" style={{ marginBottom: 20 }}>{error}</div>}

                        <div className="input-group">
                            <label>Full name</label>
                            <div className="input-wrapper">
                                <span className="input-icon">👤</span>
                                <input
                                    name="customer_name"
                                    required
                                    minLength="3"
                                    value={form.customer_name}
                                    onChange={change}
                                    placeholder="Your name"
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Email address</label>
                            <div className="input-wrapper">
                                <span className="input-icon">✉️</span>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    value={form.email}
                                    onChange={change}
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Mobile number</label>
                            <div className="input-wrapper">
                                <span className="input-icon">📞</span>
                                <input
                                    name="mobile_number"
                                    required
                                    minLength="10"
                                    maxLength="15"
                                    value={form.mobile_number}
                                    onChange={change}
                                    placeholder="10 digit mobile number"
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <div className="input-wrapper">
                                <span className="input-icon">🔒</span>
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    minLength="8"
                                    value={form.password}
                                    onChange={change}
                                    placeholder="At least 8 characters"
                                />
                            </div>
                        </div>

                        <button className="btn login-btn" disabled={loading}>
                            {loading ? "Creating account..." : "Create Account →"}
                        </button>

                        <p className="muted" style={{ textAlign: "center", marginTop: 32, fontSize: 14 }}>
                            Already registered? <Link href="/login" style={{ color: "var(--brand)", fontWeight: 700 }}>Login</Link>
                        </p>
                    </form>
                </main>
            </div>
        </>
    );
}
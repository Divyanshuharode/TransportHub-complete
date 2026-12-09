"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { customerApi } from "@/lib/api";
import { useCustomerStore } from "@/store/customer.store";

export default function Login() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const setCustomer = useCustomerStore(s => s.setCustomer);

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const r = await customerApi.login(form);
            setCustomer(r.data);
            router.push("/dashboard");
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
                
                /* Left Side */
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
                .auth-testimonial {
                    background: rgba(255,255,255,0.1);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255,255,255,0.2);
                    border-radius: 16px;
                    padding: 24px;
                    margin-top: 40px;
                    position: relative;
                    z-index: 10;
                }
                .auth-testimonial p {
                    font-style: italic;
                    margin: 0 0 12px;
                    font-size: 14.5px;
                }
                .auth-testimonial strong {
                    color: white;
                    font-size: 13px;
                }
                .auth-footer-text {
                    color: #7fb3ae;
                    font-size: 13px;
                    position: relative;
                    z-index: 10;
                }

                /* Right Side */
                .auth-main-modern {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 40px;
                }
                .auth-box-modern {
                    width: 100%;
                    max-width: 420px;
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
                {/* Left Side - Brand & Info */}
                <aside className="auth-aside-modern">
                    <Link className="auth-brand" href="/">
                        Transport<span>Hub</span>
                    </Link>

                    <div className="auth-content">
                        <div className="eyebrow" style={{ color: "#9be4dc" }}>CUSTOMER PORTAL</div>
                        <h1>Welcome back to smarter transport.</h1>
                        <p>Manage your goods bookings and stay up to date with your shipments.</p>

                        <div className="auth-testimonial">
                            <p>"TransportHub made moving our factory goods incredibly easy. The live tracking feature saved us so many calls!"</p>
                            <strong>— Rahul Sharma, Logistics Manager</strong>
                        </div>
                    </div>

                    <small className="auth-footer-text">© {new Date().getFullYear()} TransportHub</small>
                </aside>

                {/* Right Side - Form */}
                <main className="auth-main-modern">
                    <form className="auth-box-modern" onSubmit={submit}>
                        <div className="eyebrow">SIGN IN</div>
                        <h1>Login to your account</h1>
                        <p className="muted">Enter your registered email and password.</p>

                        {error && <div className="notice" style={{ marginBottom: 20 }}>{error}</div>}

                        <div className="input-group">
                            <label>Email address</label>
                            <div className="input-wrapper">
                                <span className="input-icon">✉️</span>
                                <input
                                    type="email"
                                    required
                                    value={form.email}
                                    onChange={e => setForm({ ...form, email: e.target.value })}
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <div className="input-wrapper">
                                <span className="input-icon">🔒</span>
                                <input
                                    type="password"
                                    required
                                    value={form.password}
                                    onChange={e => setForm({ ...form, password: e.target.value })}
                                    placeholder="Enter password"
                                />
                            </div>
                        </div>

                        <div style={{ textAlign: "right", marginBottom: 24 }}>
                            <Link className="muted" href="/forgot-password" style={{ fontSize: 13, fontWeight: 600 }}>
                                Forgot password?
                            </Link>
                        </div>

                        <button className="btn login-btn" disabled={loading}>
                            {loading ? "Signing in..." : "Login →"}
                        </button>

                        <p className="muted" style={{ textAlign: "center", marginTop: 32, fontSize: 14 }}>
                            New to TransportHub? <Link href="/register" style={{ color: "var(--brand)", fontWeight: 700 }}>Create account</Link>
                        </p>

                        <Link href="/" className="muted" style={{ display: "block", textAlign: "center", fontSize: 13, marginTop: 16 }}>
                            ← Back to website
                        </Link>
                    </form>
                </main>
            </div>
        </>
    );
}
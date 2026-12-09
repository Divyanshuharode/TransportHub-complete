import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";

export default function Home() {
    return (
        <>
            <style>{`
                .hero { background: linear-gradient(115deg, #0c2634, #075e59); }
                .hero h2 { color: white; }
                .hero-panel { background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.2); backdrop-filter: blur(10px); }
                .hero-panel p { color: #d4e7e6; }
                .hero-panel-feature { background: rgba(255,255,255,0.07); padding: 14px; border-radius: 10px; color: #e2f5f3; }
                
                .cta-section { background: #eaf3f2; transition: background 0.3s ease; }
                [data-theme="dark"] .cta-section { background: #1e293b; }
                
                .btn-white { background: white; color: #075e59; transition: 0.2s; }
                .btn-white:hover { background: #f0f9f8; transform: translateY(-1px); }
                [data-theme="dark"] .btn-white { background: white; color: #0f172a; }
                
                .btn-outline-white { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.3); color: white; }
                .btn-outline-white:hover { background: rgba(255,255,255,0.2); }
            `}</style>

            <PublicHeader />

            <main>
                {/* Hero Section */}
                <section className="hero">
                    <div className="container hero-grid">
                        <div>
                            <span className="pill" style={{ background: "rgba(255,255,255,0.15)", color: "white" }}>
                                Reliable goods transportation
                            </span>
                            <h1>Move your goods.<br />Move your business.</h1>
                            <p>
                                Book trusted goods transport, manage every shipment and stay informed
                                from pickup to delivery — all in one place.
                            </p>
                            <div style={{ display: "flex", gap: 12, marginTop: 26, flexWrap: "wrap" }}>
                                <Link className="btn btn-white" href="/register">Book a Transport →</Link>
                                <Link className="btn btn-outline-white" href="/services">Explore Services</Link>
                            </div>
                            <div className="hero-stat">
                                <div><strong>Easy</strong><small>Online booking</small></div>
                                <div><strong>Clear</strong><small>Booking updates</small></div>
                                <div><strong>Trusted</strong><small>Transport partners</small></div>
                            </div>
                        </div>

                        <div className="hero-panel">
                            <div className="eyebrow" style={{ color: "#9be4dc" }}>TRANSPORTHUB CUSTOMER PORTAL</div>
                            <h2 style={{ fontSize: 28, margin: "16px 0" }}>Your transport, under control.</h2>
                            <p>One dashboard for new bookings, order history and delivery updates.</p>
                            <div style={{ display: "grid", gap: 12, marginTop: 25 }}>
                                {[
                                    "Create a goods transport request",
                                    "Follow booking status updates",
                                    "Manage your account and addresses"
                                ].map((x) => (
                                    <div key={x} className="hero-panel-feature">
                                        ✓ &nbsp; {x}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="public-section">
                    <div className="container">
                        <div style={{ textAlign: "center", marginBottom: 32 }}>
                            <div className="eyebrow">WHY TRANSPORTHUB</div>
                            <h2 className="section-title">A simpler way to move goods</h2>
                            <p className="muted">From booking to delivery, manage your transport journey in one place.</p>
                        </div>
                        <div className="feature-grid">
                            {[
                                ["↗", "Easy booking", "Share pickup and drop details and create a transport request."],
                                ["▤", "Order management", "See your bookings and review their current status."],
                                ["⌖", "Shipment updates", "Follow the progress of your booking as updates are recorded."]
                            ].map(([icon, title, desc]) => (
                                <div className="card" key={title}>
                                    <div className="feature-icon">{icon}</div>
                                    <h3>{title}</h3>
                                    <p className="muted" style={{ lineHeight: 1.6 }}>{desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="public-section cta-section">
                    <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
                        <div>
                            <h2 className="section-title">Ready to book your transport?</h2>
                            <p className="muted">Create your customer account to get started.</p>
                        </div>
                        <Link className="btn" href="/register">Create an Account →</Link>
                    </div>
                </section>
            </main>

            <PublicFooter />
        </>
    );
}
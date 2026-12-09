import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";

export default function About() {
    return (
        <>
            <style>{`
                .about-hero {
                    background: linear-gradient(135deg, #0c2634 0%, #075e59 100%);
                    color: white;
                    padding: 80px 0;
                    text-align: center;
                    position: relative;
                    overflow: hidden;
                }
                .about-hero::before {
                    content: "";
                    position: absolute;
                    top: -50%;
                    right: -10%;
                    width: 500px;
                    height: 500px;
                    background: rgba(255,255,255,0.03);
                    border-radius: 50%;
                }
                .about-hero h1 {
                    font-size: clamp(32px, 5vw, 48px);
                    margin: 12px 0 16px;
                    letter-spacing: -1px;
                    color: white;
                    position: relative;
                }
                .about-hero p {
                    color: #d4e7e6;
                    font-size: 17px;
                    max-width: 600px;
                    margin: 0 auto;
                    line-height: 1.7;
                    position: relative;
                }

                .about-stats {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 24px;
                    margin: -50px auto 60px;
                    max-width: 900px;
                    position: relative;
                    z-index: 10;
                }
                .about-stat-card {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 16px;
                    padding: 30px 20px;
                    text-align: center;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.08);
                    transition: transform 0.3s ease;
                }
                .about-stat-card:hover {
                    transform: translateY(-5px);
                }
                .about-stat-card h3 {
                    font-size: 36px;
                    color: var(--brand);
                    margin: 0 0 8px;
                    font-weight: 800;
                }
                .about-stat-card p {
                    color: var(--muted);
                    font-size: 14px;
                    margin: 0;
                    font-weight: 600;
                }

                .about-content {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 50px;
                    align-items: center;
                    margin-bottom: 60px;
                }
                .about-text h2 {
                    font-size: 32px;
                    color: var(--ink);
                    margin-bottom: 20px;
                    letter-spacing: -0.5px;
                }
                .about-text p {
                    color: var(--muted);
                    line-height: 1.8;
                    font-size: 15.5px;
                    margin-bottom: 16px;
                }
                .about-image {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 20px;
                    padding: 40px;
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.05);
                }
                .about-image-item {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    padding: 16px;
                    background: var(--bg);
                    border-radius: 12px;
                    transition: 0.2s;
                }
                .about-image-item:hover {
                    transform: translateX(5px);
                }
                .about-image-icon {
                    width: 48px;
                    height: 48px;
                    border-radius: 12px;
                    background: rgba(8,126,120,0.1);
                    color: var(--brand);
                    display: grid;
                    place-items: center;
                    font-size: 22px;
                    flex-shrink: 0;
                }
                .about-image-item h4 {
                    margin: 0 0 4px;
                    color: var(--ink);
                    font-size: 15px;
                }
                .about-image-item p {
                    margin: 0;
                    font-size: 13px;
                    color: var(--muted);
                }

                .values-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 24px;
                    margin-top: 40px;
                }
                .value-card {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 16px;
                    padding: 30px;
                    transition: 0.3s;
                }
                .value-card:hover {
                    border-color: var(--brand);
                    box-shadow: 0 10px 30px rgba(8,126,120,0.1);
                }
                .value-card h3 {
                    color: var(--ink);
                    font-size: 18px;
                    margin-bottom: 12px;
                }
                .value-card p {
                    color: var(--muted);
                    font-size: 14px;
                    line-height: 1.7;
                    margin: 0;
                }

                @media (max-width: 900px) {
                    .about-content { grid-template-columns: 1fr; gap: 30px; }
                    .about-stats { margin-top: -30px; }
                }
            `}</style>

            <PublicHeader />

            <main>
                {/* Hero Section */}
                <section className="about-hero">
                    <div className="container">
                        <div className="eyebrow" style={{ color: "#9be4dc" }}>ABOUT US</div>
                        <h1>Making goods transportation easier</h1>
                        <p>
                            TransportHub is a goods transportation marketplace concept designed to connect
                            customers who need to move goods with transport partners.
                        </p>
                    </div>
                </section>

                {/* Stats Section */}
                <div className="container">
                    <div className="about-stats">
                        <div className="about-stat-card">
                            <h3>Fast</h3>
                            <p>Booking Process</p>
                        </div>
                        <div className="about-stat-card">
                            <h3>Clear</h3>
                            <p>Status Updates</p>
                        </div>
                        <div className="about-stat-card">
                            <h3>Trusted</h3>
                            <p>Transport Partners</p>
                        </div>
                    </div>
                </div>

                {/* Main Content Section */}
                <section className="container" style={{ paddingBottom: "60px" }}>
                    <div className="about-content">
                        <div className="about-text">
                            <h2>Our Focus</h2>
                            <p>
                                A clear booking experience, organized shipment information and dependable
                                communication throughout the transport journey.
                            </p>
                            <p>
                                We believe that moving goods shouldn't be complicated. That's why we've built
                                a platform that puts the customer first, providing transparency and control
                                at every step.
                            </p>
                            <Link href="/register" className="btn" style={{ marginTop: "16px" }}>
                                Get Started →
                            </Link>
                        </div>

                        <div className="about-image">
                            <div className="about-image-item">
                                <div className="about-image-icon">✓</div>
                                <div>
                                    <h4>Easy Booking</h4>
                                    <p>Create a transport request in minutes</p>
                                </div>
                            </div>
                            <div className="about-image-item">
                                <div className="about-image-icon">⟳</div>
                                <div>
                                    <h4>Real-time Updates</h4>
                                    <p>Track your shipment status anytime</p>
                                </div>
                            </div>
                            <div className="about-image-item">
                                <div className="about-image-icon">🛡</div>
                                <div>
                                    <h4>Secure & Reliable</h4>
                                    <p>Your goods are in safe hands</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="container" style={{ paddingBottom: "80px" }}>
                    <div style={{ textAlign: "center", marginBottom: 20 }}>
                        <div className="eyebrow">OUR VALUES</div>
                        <h2 className="section-title">What drives us</h2>
                    </div>
                    <div className="values-grid">
                        <div className="value-card">
                            <div className="feature-icon" style={{ marginBottom: 16 }}>🤝</div>
                            <h3>Trust & Transparency</h3>
                            <p>Clear pricing, honest communication, and no hidden surprises at any step of the journey.</p>
                        </div>
                        <div className="value-card">
                            <div className="feature-icon" style={{ marginBottom: 16 }}>⚡</div>
                            <h3>Speed & Efficiency</h3>
                            <p>Quick booking processes and fast assignments, so your business never has to wait.</p>
                        </div>
                        <div className="value-card">
                            <div className="feature-icon" style={{ marginBottom: 16 }}>🌱</div>
                            <h3>Customer First</h3>
                            <p>We design every feature with the goal of making your life easier and your operations smoother.</p>
                        </div>
                    </div>
                </section>
            </main>

            <PublicFooter />
        </>
    );
}
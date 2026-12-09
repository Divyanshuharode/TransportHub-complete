import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";

export default function Services() {
    return (
        <>
            <style>{`
                .services-hero {
                    background: linear-gradient(135deg, #0c2634 0%, #075e59 100%);
                    color: white;
                    padding: 80px 0;
                    text-align: center;
                    position: relative;
                    overflow: hidden;
                }
                .services-hero::before {
                    content: "";
                    position: absolute;
                    top: -30%;
                    left: -10%;
                    width: 400px;
                    height: 400px;
                    background: rgba(255,255,255,0.03);
                    border-radius: 50%;
                }
                .services-hero h1 {
                    font-size: clamp(32px, 5vw, 48px);
                    margin: 12px 0 16px;
                    letter-spacing: -1px;
                    color: white;
                    position: relative;
                }
                .services-hero p {
                    color: #d4e7e6;
                    font-size: 17px;
                    max-width: 650px;
                    margin: 0 auto;
                    line-height: 1.7;
                    position: relative;
                }

                .services-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 30px;
                    margin-top: 40px;
                    margin-bottom: 60px;
                }
                .service-card {
                    background: var(--card-bg);
                    border: 1px solid var(--card-border);
                    border-radius: 20px;
                    padding: 40px 30px;
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }
                .service-card::before {
                    content: "";
                    position: absolute;
                    top: 0; left: 0; right: 0;
                    height: 4px;
                    background: var(--brand);
                    transform: scaleX(0);
                    transform-origin: left;
                    transition: transform 0.3s ease;
                }
                .service-card:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                    border-color: var(--brand);
                }
                .service-card:hover::before {
                    transform: scaleX(1);
                }
                .service-icon {
                    width: 60px;
                    height: 60px;
                    border-radius: 16px;
                    background: rgba(8,126,120,0.1);
                    color: var(--brand);
                    display: grid;
                    place-items: center;
                    font-size: 28px;
                    margin-bottom: 24px;
                }
                .service-card h3 {
                    font-size: 20px;
                    color: var(--ink);
                    margin: 0 0 12px;
                }
                .service-card p {
                    color: var(--muted);
                    line-height: 1.7;
                    margin: 0;
                    font-size: 14.5px;
                }

                .services-cta {
                    background: var(--bg);
                    border: 1px solid var(--line);
                    border-radius: 24px;
                    padding: 50px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 30px;
                    flex-wrap: wrap;
                    margin-bottom: 80px;
                }
                .services-cta h2 {
                    font-size: 28px;
                    color: var(--ink);
                    margin: 0 0 8px;
                }
                .services-cta p {
                    color: var(--muted);
                    margin: 0;
                    font-size: 15px;
                }

                @media (max-width: 600px) {
                    .services-cta { padding: 30px; }
                }
            `}</style>

            <PublicHeader />

            <main>
                {/* Hero Section */}
                <section className="services-hero">
                    <div className="container">
                        <div className="eyebrow" style={{ color: "#9be4dc" }}>OUR SERVICES</div>
                        <h1>Transport solutions for your goods</h1>
                        <p>
                            From booking to delivery, we provide a streamlined experience to move
                            your commercial and personal goods with ease and transparency.
                        </p>
                    </div>
                </section>

                {/* Services Grid */}
                <section className="container">
                    <div className="services-grid">
                        <div className="service-card">
                            <div className="service-icon">🚚</div>
                            <h3>Goods Transport</h3>
                            <p>
                                Create requests to move commercial and personal goods. Choose
                                your pickup and drop locations and let us handle the rest.
                            </p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon">📋</div>
                            <h3>Booking Management</h3>
                            <p>
                                Review booking information, track shipment status, and manage
                                all your transport activities from a single dashboard.
                            </p>
                        </div>
                        <div className="service-card">
                            <div className="service-icon">🤝</div>
                            <h3>Transport Coordination</h3>
                            <p>
                                Connect with reliable transport partners through our booking
                                workflow for a smooth and dependable delivery process.
                            </p>
                        </div>
                    </div>

                    {/* CTA Section */}
                    <div className="services-cta">
                        <div>
                            <h2>Ready to get started?</h2>
                            <p>Create your account today and book your first transport in minutes.</p>
                        </div>
                        <Link className="btn" href="/register" style={{ padding: "14px 28px", fontSize: "16px" }}>
                            Get Started →
                        </Link>
                    </div>
                </section>
            </main>

            <PublicFooter />
        </>
    );
}
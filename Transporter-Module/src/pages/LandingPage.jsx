import { Link } from "react-router-dom";
import TransportSlider from "../component/TransportSlider";
import {
    Users, CreditCard, TrendingDown, HeadphonesIcon, Truck,
    ArrowRight, ShieldCheck, Zap, Star, CheckCircle2, Box,
    MapPin, PlayCircle
} from "lucide-react";

function LandingPage() {
    const features = [
        { icon: Users, title: "45 Crore+ Customers", text: "Connect with a massive network of businesses." },
        { icon: CreditCard, title: "Secure Payments", text: "Fast, reliable and 100% secure transactions." },
        { icon: TrendingDown, title: "Low Cost", text: "Save more on operations with competitive rates." },
        { icon: HeadphonesIcon, title: "24/7 Support", text: "One click support whenever you need it." },
    ];

    return (
        <div className="relative min-h-screen overflow-hidden bg-[#050810] font-sans text-slate-200 selection:bg-teal-500/30">

            {/* Custom CSS for smooth entry animations */}
            <style>{`
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-up {
                    animation: fadeUp 0.8s ease forwards;
                }
            `}</style>

            {/* Background Ambient Glows & Grid */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-teal-500/10 blur-[120px]" />
            <div className="pointer-events-none absolute top-1/2 -right-40 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[100px]" />

            {/* Navbar */}
            <nav className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-4 border-b border-white/5 bg-[#050810]/80 px-6 py-4 backdrop-blur-xl md:px-12 transition-all">
                <Link to="/" className="flex items-center gap-2 group">
                    <span className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-blue-600 text-white shadow-[0_0_20px_rgba(20,184,166,0.4)] group-hover:shadow-[0_0_30px_rgba(20,184,166,0.6)] transition-all duration-300">
                        <Box size={22} />
                    </span>
                    <span className="text-xl font-extrabold tracking-tight text-white">TransportHub</span>
                </Link>

                <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-400">
                    <a href="#features" className="transition-colors hover:text-teal-400">Features</a>
                    <a href="#how-it-works" className="transition-colors hover:text-teal-400">How it works</a>
                    <a href="#reviews" className="transition-colors hover:text-teal-400">Reviews</a>
                    <a href="#partners" className="transition-colors hover:text-teal-400">Partners</a>
                </div>

                <div className="flex items-center gap-3">
                    <Link to="/login" className="hidden sm:block text-sm font-semibold text-slate-300 transition-colors hover:text-white">
                        Log in
                    </Link>
                    <Link to="/register" className="group flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#070a13] transition-all hover:bg-slate-200 hover:scale-105 active:scale-95 shadow-lg">
                        Get Started
                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative z-10 mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 lg:px-8 lg:pt-32">
                <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">

                    {/* Left Text */}
                    <div className="text-center lg:text-left animate-fade-up">
                        <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-teal-400 mb-6 shadow-[0_0_15px_rgba(20,184,166,0.2)]">
                            <Zap size={14} className="fill-teal-400" /> India's #1 Transport Marketplace
                        </div>

                        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.1]">
                            Move goods <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">faster</span>, safer, and smarter.
                        </h1>

                        <p className="mx-auto mt-6 max-w-xl text-lg text-slate-400 lg:mx-0 leading-relaxed">
                            Book verified trucks in minutes. Track every shipment in real-time. Grow your transport business on a single platform.
                        </p>

                        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 lg:justify-start">
                            <Link to="/register" className="group flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-teal-500 px-8 py-4 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.4)] transition-all hover:bg-teal-400 hover:shadow-[0_0_30px_rgba(20,184,166,0.6)] hover:-translate-y-0.5">
                                Book a Truck <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                            </Link>
                            <Link to="/register" className="group flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/10 hover:-translate-y-0.5">
                                <PlayCircle size={18} /> Become a Transporter
                            </Link>
                        </div>

                        {/* Trust Stats */}
                        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 lg:justify-start opacity-80">
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-white">12k+</span>
                                <span className="text-xs text-slate-400 uppercase tracking-wider">Bookings</span>
                            </div>
                            <div className="h-8 w-px bg-white/10"></div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-white">2.5k+</span>
                                <span className="text-xs text-slate-400 uppercase tracking-wider">Trucks</span>
                            </div>
                            <div className="h-8 w-px bg-white/10"></div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-white">99.2%</span>
                                <span className="text-xs text-slate-400 uppercase tracking-wider">On Time</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Slider (Glass Frame) */}
                    <div className="relative mx-auto w-full max-w-lg lg:max-w-none animate-fade-up" style={{ animationDelay: '200ms' }}>
                        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-teal-500/30 to-blue-500/30 opacity-50 blur-xl"></div>
                        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0a0f1c] shadow-2xl">
                            <TransportSlider />
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Logos */}
            <section className="border-y border-white/5 bg-[#0a0f1c]/50 py-8 backdrop-blur-sm">
                <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Trusted by top logistics companies</p>
                    <div className="mt-6 flex flex-wrap justify-center gap-10 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        <div className="flex items-center gap-2 text-xl font-bold text-white"><Box size={24} /> AcmeCorp</div>
                        <div className="flex items-center gap-2 text-xl font-bold text-white"><Truck size={24} /> GlobalLogistics</div>
                        <div className="flex items-center gap-2 text-xl font-bold text-white"><MapPin size={24} /> IndiaPost</div>
                        <div className="flex items-center gap-2 text-xl font-bold text-white"><ShieldCheck size={24} /> CargoSecure</div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="relative z-10 mx-auto mt-24 max-w-7xl px-4 sm:px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Built for modern logistics</h2>
                    <p className="mt-4 text-slate-400">Everything you need to manage your transport business efficiently, in one place.</p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <div key={i} className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-6 shadow-2xl backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-teal-500/30 hover:shadow-teal-500/10">
                                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20 group-hover:shadow-[0_0_15px_rgba(20,184,166,0.3)] transition-all">
                                    <Icon size={24} />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-sm text-slate-400 leading-relaxed">{item.text}</p>
                                <div className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full bg-teal-500/5 blur-2xl group-hover:bg-teal-500/10 transition-all" />
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Success Stories & Reviews */}
            <section id="reviews" className="relative z-10 mx-auto mt-24 max-w-7xl px-4 sm:px-6">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

                    {/* CTA Panel */}
                    <div id="partners" className="lg:col-span-2 relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0d1425] to-[#0a0f1c] p-8 sm:p-12 shadow-2xl">
                        <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-teal-500/10 blur-[80px]" />

                        <div className="relative z-10">
                            <h2 className="text-3xl font-extrabold text-white">Transporter Success Stories</h2>
                            <p className="mt-2 text-slate-400">Real growth. Better opportunities. More business.</p>

                            <div className="mt-8 grid gap-4 sm:grid-cols-2">
                                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5 hover:bg-white/[0.04] transition-colors">
                                    <Truck size={24} className="text-blue-400 mb-3" />
                                    <p className="font-bold text-white">Grow Your Business</p>
                                    <p className="mt-1 text-sm text-slate-400">Connect with customers and find new transport opportunities instantly.</p>
                                </div>
                                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5 hover:bg-white/[0.04] transition-colors">
                                    <TrendingDown size={24} className="text-orange-400 mb-3" />
                                    <p className="font-bold text-white">Better Opportunities</p>
                                    <p className="mt-1 text-sm text-slate-400">Manage your entire transport business from one powerful dashboard.</p>
                                </div>
                            </div>

                            <Link to="/register" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-teal-400 hover:text-teal-300 transition-colors group">
                                Join as a partner <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>
                    </div>

                    {/* Reviews */}
                    <div className="rounded-3xl border border-white/5 bg-[#0a0f1c]/80 p-8 shadow-2xl backdrop-blur-xl flex flex-col justify-center">
                        <div className="flex items-center gap-1 text-amber-400 mb-6">
                            <Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" />
                        </div>
                        <p className="text-lg text-white font-medium italic leading-relaxed">"A simple platform to explore new business opportunities. Managing transport work has never been this easy."</p>

                        <div className="mt-6 flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center text-teal-400 font-bold border border-white/10">TP</div>
                            <div>
                                <p className="text-sm font-bold text-white">Transport Partner</p>
                                <p className="text-xs text-slate-400 flex items-center gap-1"><CheckCircle2 size={12} className="text-teal-400" /> Verified User</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="relative z-10 mx-auto mt-24 max-w-5xl px-4 sm:px-6">
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-teal-500 p-10 text-center shadow-[0_0_50px_rgba(20,184,166,0.2)] sm:p-16">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />
                    <div className="relative z-10">
                        <h2 className="text-3xl font-extrabold text-[#050810] sm:text-5xl">Ready to move your goods?</h2>
                        <p className="mx-auto mt-4 max-w-xl text-sm font-medium text-[#050810]/80 sm:text-lg">
                            Join thousands of businesses using TransportHub for reliable, transparent transportation.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                            <Link to="/register" className="group flex items-center justify-center gap-2 rounded-xl bg-[#050810] px-8 py-4 text-sm font-bold text-white transition-all hover:bg-[#0a0f1c] hover:shadow-xl hover:-translate-y-0.5">
                                Get Started Free
                                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                            </Link>
                            <Link to="/login" className="flex items-center justify-center rounded-xl bg-white/20 px-8 py-4 text-sm font-bold text-[#050810] backdrop-blur-md transition-all hover:bg-white/30 hover:-translate-y-0.5">
                                Log in to Dashboard
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="relative z-10 mt-24 border-t border-white/5 bg-[#050810] px-6 py-12 md:px-12">
                <div className="mx-auto max-w-7xl grid gap-8 md:grid-cols-4">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="grid place-items-center w-8 h-8 rounded-lg bg-teal-500 text-[#050810]">
                                <Truck size={18} />
                            </span>
                            <h3 className="text-xl font-bold text-white">Transport Hub</h3>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                            The trusted marketplace for goods transportation. Connecting goods, businesses and transport partners with a modern, reliable platform.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-4">Product</h4>
                        <div className="flex flex-col gap-3 text-sm text-slate-400">
                            <a href="#features" className="hover:text-teal-400 transition-colors">Features</a>
                            <a href="#how-it-works" className="hover:text-teal-400 transition-colors">How it works</a>
                            <Link to="/login" className="hover:text-teal-400 transition-colors">Transporter Login</Link>
                            <Link to="/register" className="hover:text-teal-400 transition-colors">Register</Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-4">Company</h4>
                        <div className="flex flex-col gap-3 text-sm text-slate-400">
                            <a href="#" className="hover:text-teal-400 transition-colors">About Us</a>
                            <a href="#" className="hover:text-teal-400 transition-colors">Careers</a>
                            <a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a>
                        </div>
                    </div>
                </div>

                <div className="mx-auto mt-12 max-w-7xl flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-6 text-xs font-medium text-slate-500">
                    <p>© {new Date().getFullYear()} Transport Hub. All rights reserved.</p>
                    <div className="mt-4 flex gap-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                    </div>
                </div>
            </footer>

        </div>
    );
}

export default LandingPage;
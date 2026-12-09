import { Link } from "react-router-dom";
import { ArrowRight, Truck, Activity, Zap, ShieldCheck, Box } from "lucide-react";
import DashboardCards from "./DashboardCards";
// import BookingChart from "./BookingChart";
// import BookingStatus from "./BookingStatus";

function Dashboard() {
    return (
        <div className="relative min-h-full overflow-hidden bg-[#070a13] p-4 sm:p-6 lg:p-8">

            {/* Background Ambient Glows */}
            <div className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />
            <div className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-teal-500/10 blur-[120px]" />

            <div className="relative z-10">

                {/* Welcome Banner */}
                <div className="relative mb-6 flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-[#0a0f1c] via-[#0d1425] to-[#0a0f1c] px-5 py-6 shadow-2xl sm:px-6">

                    {/* Banner Top Accent Line */}
                    <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-transparent opacity-50" />

                    <div className="relative z-10">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-400 flex items-center gap-1.5">
                            <ShieldCheck size={12} /> TransportHub · Transport Partner
                        </p>

                        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-white flex items-center gap-2 sm:text-3xl">
                            Welcome back, Transporter
                            <Zap size={20} className="text-teal-400 fill-teal-400/20" />
                        </h1>

                        <p className="mt-2 max-w-lg text-sm text-slate-400">
                            Manage your vehicles, bookings, and transport requests from one central command.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center gap-4">
                        <div className="hidden h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-teal-400 shadow-inner sm:flex">
                            <Truck size={22} />
                        </div>

                        <Link
                            to="/transporter/bookings"
                            className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.4)] transition-all hover:bg-teal-400 hover:shadow-[0_0_30px_rgba(20,184,166,0.6)]"
                        >
                            View Bookings
                            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>

                {/* Dashboard Cards */}
                <div className="mb-6">
                    <DashboardCards />
                </div>

                {/* Charts (Commented out as per original) */}
                {/* <div className="mb-6 grid grid-cols-1 gap-5 xl:grid-cols-5">
                    <div className="xl:col-span-3 rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl">
                        <BookingChart />
                    </div>
                    <div className="xl:col-span-2 rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl">
                        <BookingStatus />
                    </div>
                </div> */}

                {/* Recent Bookings Table */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">

                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 px-6 py-5">
                        <div>
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                <Activity size={18} className="text-teal-400" />
                                Recent Bookings
                            </h2>
                            <p className="mt-1 text-xs text-slate-400">Latest transport bookings</p>
                        </div>

                        <Link
                            to="/transporter/bookings"
                            className="group flex items-center gap-1 text-sm font-semibold text-teal-400 transition-colors hover:text-teal-300"
                        >
                            View all bookings
                            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[680px] text-left text-sm">
                            <thead className="bg-[#050810] text-[11px] uppercase tracking-widest text-slate-500">
                                <tr>
                                    {["Booking ID", "Customer", "Route", "Vehicle", "Date", "Status"].map((title) => (
                                        <th key={title} className="px-6 py-4 font-bold border-b border-white/5">{title}</th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-white/5">
                                <tr>
                                    <td colSpan={6} className="px-5 py-16 text-center">
                                        <div className="flex flex-col items-center gap-3">
                                            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-slate-800/50 border border-white/5 text-slate-500">
                                                <Box size={26} />
                                            </div>
                                            <p className="text-sm font-semibold text-slate-300">No recent bookings</p>
                                            <p className="text-xs text-slate-500">Booking data will appear here when the API is connected.</p>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Dashboard;
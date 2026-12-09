import {
    Truck,
    LayoutDashboard,
    ClipboardList,
    CalendarCheck,
    MapPin,
    Users,
    Wallet,
    ChartNoAxesColumn,
    UserRound,
    FileCheck,
    Settings,
    LogOut,
    ChevronsUpDown,
    Box
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import transporterStore from "../../store/transporter.store";

// Helper for consistent NavLink styling
const navLinkClass = ({ isActive }) =>
    `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300 ${isActive
        ? "bg-gradient-to-r from-teal-500/15 to-transparent text-teal-300 shadow-[inset_3px_0_0_0_#14b8a6] border border-white/5"
        : "text-slate-400 hover:bg-white/5 hover:text-white border border-transparent"
    }`;

function Sidebar() {
    const navigate = useNavigate();
    const { logOut } = transporterStore();

    const logout = () => {
        logOut();
        navigate("/");
    };

    return (
        <nav className="flex h-screen w-[260px] flex-col border-r border-white/5 bg-[#0a0f1c] shadow-2xl relative z-50">

            {/* Subtle Ambient Glow */}
            <div className="pointer-events-none absolute top-0 left-0 w-full h-32 bg-teal-500/5 blur-3xl " />

            {/* Logo Section */}
            <div className="flex items-center gap-3 border-b border-white/5 px-6 py-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-blue-600 shadow-[0_0_20px_rgba(20,184,166,0.3)]">
                    <Truck size={24} className="text-white" />
                </div>
                <div>
                    <h1 className="text-lg font-bold tracking-tight text-white">Transport Hub</h1>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-teal-500/80">
                        Welcome back
                    </p>
                </div>
            </div>

            {/* Navigation Area */}
            <div className="flex-1 space-y-6 overflow-y-auto px-3 py-5 custom-scrollbar hide-scrollbar">

                {/* Main Menu */}
                <div>
                    <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                        MAIN MENU
                    </p>
                    <div className="space-y-1">
                        <NavLink to="/transporter" end className={navLinkClass}>
                            <LayoutDashboard size={19} className="group-hover:text-teal-400 transition-colors" />
                            <span>Dashboard</span>
                        </NavLink>
                        <NavLink to="/transporter/vehicles" className={navLinkClass}>
                            <Truck size={19} className="group-hover:text-teal-400 transition-colors" />
                            <span>My Vehicles</span>
                        </NavLink>
                        <NavLink to="/transporter/transportRequests" className={navLinkClass}>
                            <ClipboardList size={19} className="group-hover:text-teal-400 transition-colors" />
                            <span>Transport Requests</span>
                        </NavLink>
                        <NavLink to="/transporter/bookings" className={navLinkClass}>
                            <CalendarCheck size={19} className="group-hover:text-teal-400 transition-colors" />
                            <span>My Bookings</span>
                        </NavLink>
                        <NavLink to="/transporter/livetracking" className={navLinkClass}>
                            <MapPin size={19} className="group-hover:text-teal-400 transition-colors" />
                            <span>Live Tracking</span>
                        </NavLink>
                    </div>
                </div>

                {/* Business */}
                <div>
                    <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                        BUSINESS
                    </p>
                    <div className="space-y-1">
                        <NavLink to="/transporter/drivers" className={navLinkClass}>
                            <Users size={19} className="group-hover:text-teal-400 transition-colors" />
                            <span>My Drivers</span>
                        </NavLink>
                        <NavLink to="/transporter/earnings_payments" className={navLinkClass}>
                            <Wallet size={19} className="group-hover:text-teal-400 transition-colors" />
                            <span>Earnings & Payments</span>
                        </NavLink>
                        <NavLink to="/transporter/reports" className={navLinkClass}>
                            <ChartNoAxesColumn size={19} className="group-hover:text-teal-400 transition-colors" />
                            <span>Reports</span>
                        </NavLink>
                    </div>
                </div>

                {/* Account */}
                <div>
                    <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                        ACCOUNT
                    </p>
                    <div className="space-y-1">
                        <NavLink to="/transporter/profile" className={navLinkClass}>
                            <UserRound size={19} className="group-hover:text-teal-400 transition-colors" />
                            <span>My Profile</span>
                        </NavLink>
                        <NavLink to="/transporter/documentsVerify" className={navLinkClass}>
                            <FileCheck size={19} className="group-hover:text-teal-400 transition-colors" />
                            <span>Documents & Verification</span>
                        </NavLink>
                        <NavLink to="/transporter/settings" className={navLinkClass}>
                            <Settings size={19} className="group-hover:text-teal-400 transition-colors" />
                            <span>Settings</span>
                        </NavLink>
                    </div>
                </div>
            </div>

            {/* Logout Button */}
            <div className="px-4 pb-2">
                <button
                    onClick={logout}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-400 transition-all hover:bg-red-500/10 hover:text-red-300 border border-transparent hover:border-red-500/20"
                >
                    <LogOut size={19} />
                    <span>Logout</span>
                </button>
            </div>

            <div className="mx-5 border-t border-white/5" />

            {/* Profile Footer */}
            <div className="flex items-center gap-3 px-5 py-5 cursor-pointer hover:bg-white/[0.02] transition-colors rounded-b-xl">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 border border-white/10 text-teal-400 shadow-inner">
                    <UserRound size={20} />
                </div>

                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-white">
                        Transporter Name
                    </p>
                    <p className="text-[11px] font-medium text-slate-500">
                        Transport Partner
                    </p>
                </div>

                <ChevronsUpDown size={16} className="text-slate-500" />
            </div>
        </nav>
    );
}

export default Sidebar;
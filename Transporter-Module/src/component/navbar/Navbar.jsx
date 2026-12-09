import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    Menu, Bell, Search, UserRound, ChevronDown,
    Zap, ShieldCheck, LogOut, Settings, User
} from "lucide-react";
import transporterStore from "../../store/transporter.store";

export default function TransporterNavbar() {
    const navigate = useNavigate();
    const { logOut, transporter } = transporterStore();
    const user = transporter?.[0] || {};

    // State for Dropdown
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = () => {
        logOut();
        navigate("/");
    };

    return (
        // Sticky Glassmorphism Header
        <nav className="sticky top-0 z-40 flex items-center justify-between border-b border-white/5 bg-[#070a13]/80 px-4 py-3 backdrop-blur-xl sm:px-6">

            {/* Left Section */}
            <div className="flex items-center gap-4">
                {/* Mobile Menu Toggle */}
                <button className="rounded-xl border border-white/5 bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-white lg:hidden">
                    <Menu size={20} />
                </button>

                <div>
                    <h1 className="text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
                        Dashboard
                        <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-teal-500/30 bg-teal-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-teal-400">
                            <ShieldCheck size={10} /> Partner
                        </span>
                    </h1>
                    <p className="text-xs font-medium text-slate-400">Manage your transport business</p>
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3 sm:gap-5">

                {/* Search Bar */}
                <div className="group relative hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 transition-all focus-within:border-teal-500/50 focus-within:bg-white/10 focus-within:shadow-[0_0_15px_rgba(20,184,166,0.2)] md:flex">
                    <Search size={16} className="text-slate-500 transition-colors group-focus-within:text-teal-400" />
                    <input
                        type="text"
                        placeholder="Search requests..."
                        className="w-40 bg-transparent text-sm text-white outline-none placeholder:text-slate-500 lg:w-56"
                    />
                    <kbd className="hidden rounded border border-white/10 bg-white/5 px-1.5 font-sans text-[10px] text-slate-400 lg:inline-block">
                        ⌘K
                    </kbd>
                </div>

                {/* Notification */}
                <button className="relative rounded-xl border border-transparent p-2 text-slate-400 transition-all hover:border-white/10 hover:bg-white/5 hover:text-white">
                    <Bell size={20} />
                    <span className="absolute right-2 top-2 flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
                    </span>
                </button>

                {/* Divider */}
                <div className="hidden h-8 w-px bg-white/10 sm:block"></div>

                {/* Profile Section with Dropdown */}
                <div className="relative" ref={dropdownRef}>

                    {/* Profile Button */}
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className={`flex items-center gap-2 sm:gap-3 rounded-xl p-1 sm:pr-2 transition-all ${isDropdownOpen ? 'bg-white/10' : 'hover:bg-white/5'}`}
                    >
                        {/* 🔥 Avatar with Gradient Ring & IMAGE FIX */}
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-blue-600 p-[2px] shadow-[0_0_15px_rgba(20,184,166,0.3)]">
                            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#0a0f1c] text-teal-400">
                                {user.profile_image ? (
                                    <img
                                        src={user.profile_image}
                                        alt="Profile"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <UserRound size={18} />
                                )}
                            </div>
                        </div>

                        <div className="hidden text-left sm:block">
                            <p className="text-sm font-bold text-white leading-tight truncate max-w-[120px]">
                                {user.transporter_name || "Transporter"}
                            </p>
                            <p className="text-[11px] font-medium text-slate-400 truncate max-w-[120px]">
                                {user.email || "partner@transporthub.com"}
                            </p>
                        </div>

                        <ChevronDown size={16} className={`hidden text-slate-500 transition-transform duration-200 sm:block ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Dropdown Menu */}
                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-56 origin-top-right overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">

                            {/* User Info Header */}
                            <div className="border-b border-white/5 px-4 py-3 flex items-center gap-3">
                                {/* 🔥 Dropdown Image */}
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20">
                                    {user.profile_image ? (
                                        <img src={user.profile_image} alt="Profile" className="h-full w-full object-cover" />
                                    ) : (
                                        <UserRound size={18} />
                                    )}
                                </div>
                                <div className="min-w-0">
                                    <p className="text-sm font-bold text-white truncate">
                                        {user.transporter_name || "Transporter"}
                                    </p>
                                    <p className="text-xs text-slate-400 truncate">
                                        {user.email || "partner@transporthub.com"}
                                    </p>
                                </div>
                            </div>

                            {/* Menu Items */}
                            <div className="p-1.5 space-y-0.5">
                                <button onClick={() => navigate("/transporter/profile")} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white">
                                    <User size={16} className="text-slate-400" /> My Profile
                                </button>
                                <button onClick={() => navigate("/transporter/settings")} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white">
                                    <Settings size={16} className="text-slate-400" /> Settings
                                </button>
                            </div>

                            {/* Logout Section */}
                            <div className="border-t border-white/5 p-1.5">
                                <button
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
                                >
                                    <LogOut size={16} /> Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>

            </div>
        </nav>
    );
}
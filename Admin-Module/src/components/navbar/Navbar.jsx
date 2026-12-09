import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    UserRound,
    ChevronDown,
    Search,
    LogOut,
    ShieldCheck,
    Settings,
    User,
    BellRing
} from "lucide-react";
import adminStore from "../../store/admin.store";

function Navbar() {
    const navigate = useNavigate();
    const { logoutInfo, admin } = adminStore();
    // console.log(admin);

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

    const logout = () => {
        logoutInfo();
        navigate("/");
    };

    return (
        <header className="sticky top-0 z-40 flex min-h-16 items-center justify-between gap-4 border-b border-white/5 bg-[#070a13]/80 px-4 backdrop-blur-xl sm:px-6">

            {/* Left Section: Title & Badge */}
            <div>
                <h1 className="text-lg font-extrabold tracking-tight text-white flex items-center gap-2">
                    Admin Panel
                    <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-teal-500/30 bg-teal-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-teal-400">
                        <ShieldCheck size={12} /> Root
                    </span>
                </h1>
                <p className="text-xs font-medium text-slate-400">Welcome back, Admin</p>
            </div>

            {/* Right Section: Actions & Profile */}
            <div className="flex items-center gap-3 sm:gap-5">

                {/* Search Bar */}
                <div className="relative group hidden sm:block">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-teal-400 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-52 rounded-full border border-white/10 bg-white/5 py-2 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                    />
                </div>

                {/* Divider */}
                <div className="hidden h-8 w-px bg-white/10 sm:block"></div>

                {/* Profile Section with Dropdown */}
                <div className="relative" ref={dropdownRef}>

                    {/* Profile Button */}
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className={`flex items-center gap-2 sm:gap-3 rounded-xl p-1 sm:pr-2 transition-all ${isDropdownOpen ? 'bg-white/10' : 'hover:bg-white/5'}`}
                    >
                        {/* Avatar with Gradient Ring */}
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-blue-600 p-[2px] shadow-[0_0_15px_rgba(20,184,166,0.3)]">
                            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0a0f1c] text-teal-400">
                                <UserRound size={18} />
                            </div>
                        </div>

                        <div className="hidden text-left sm:block">
                            <p className="text-sm font-bold text-white leading-tight">{admin?.userName || admin?.userName || "Admin User"}</p>
                            <p className="text-[10px] font-medium text-slate-400">{admin?.email || admin?.email || "Admin User"}</p>
                        </div>

                        <ChevronDown size={16} className={`hidden text-slate-500 transition-transform duration-200 sm:block ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Dropdown Menu */}
                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-56 origin-top-right overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">

                            {/* User Info Header */}
                            <div className="border-b border-white/5 px-4 py-3">
                                <p className="text-sm font-bold text-white">{admin?.userName || admin?.userName || "Admin User"}</p>
                                <p className="text-xs text-slate-400 truncate">{admin?.email || admin?.email || "admin@transporthub.com"}</p>
                            </div>

                            {/* Menu Items */}
                            <div className="p-1.5 space-y-0.5">
                                <button onClick={() => navigate("/admin/profile")} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white">
                                    <User size={16} className="text-slate-400" /> My Profile
                                </button>
                                <button onClick={() => navigate("/admin/settings")} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white">
                                    <Settings size={16} className="text-slate-400" /> Settings
                                </button>
                                <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white">
                                    <BellRing size={16} className="text-slate-400" /> Notifications
                                </button>
                            </div>

                            {/* Logout Section */}
                            <div className="border-t border-white/5 p-1.5">
                                <button
                                    onClick={logout}
                                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
                                >
                                    <LogOut size={16} /> Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>

            </div>
        </header>
    );
}

export default Navbar;
import { NavLink } from "react-router-dom";
import {
    FaTachometerAlt,
    FaUserShield,
    FaUsers,
    FaUserFriends,
    FaTruck,
    FaCarSide,
    FaBoxes,
    FaClipboardList,
    FaCog,
} from "react-icons/fa";

// Common NavLink style function to keep code clean and consistent
const navLinkClass = ({ isActive }) =>
    `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300 ${isActive
        ? "bg-gradient-to-r from-teal-500/15 to-transparent text-teal-300 shadow-[inset_3px_0_0_0_#14b8a6] border border-white/5"
        : "text-slate-400 hover:bg-white/5 hover:text-white border border-transparent"
    }`;

function Sidebar() {
    return (
        <aside className="flex h-screen w-64 shrink-0 flex-col bg-[#0a0f1c] border-r border-white/5 text-slate-200 relative z-50">

            {/* Ambient Background Glow */}
            <div className="pointer-events-none absolute top-0 left-0 w-full h-32 bg-teal-500/5 blur-3xl" />

            {/* Logo Header */}
            <div className="flex h-20 items-center gap-3 border-b border-white/5 px-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-blue-600 text-white shadow-[0_0_20px_rgba(20,184,166,0.3)]">
                    <FaTruck className="text-lg" />
                </div>
                <div>
                    <h1 className="text-base font-bold tracking-wide text-white">TransportHub</h1>
                    <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-teal-400/80">Admin Console</p>
                </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5 custom-scrollbar">

                {/* Workspace */}
                <div>
                    <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Workspace</p>
                    <NavLink to="/admin" end className={navLinkClass}>
                        <FaTachometerAlt className="w-4 text-base group-hover:text-teal-400 transition-colors" />
                        <span>Dashboard</span>
                    </NavLink>
                </div>

                {/* Management */}
                <div>
                    <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Management</p>
                    <div className="space-y-1">
                        <NavLink to="/admin/roles" end className={navLinkClass}>
                            <FaUserShield className="w-4 text-base group-hover:text-teal-400 transition-colors" />
                            <span>Roles</span>
                        </NavLink>
                        <NavLink to="/admin/users" className={navLinkClass}>
                            <FaUsers className="w-4 text-base group-hover:text-teal-400 transition-colors" />
                            <span>Users</span>
                        </NavLink>
                        <NavLink to="/admin/transporters" className={navLinkClass}>
                            <FaTruck className="w-4 text-base group-hover:text-teal-400 transition-colors" />
                            <span>Transporters</span>
                        </NavLink>
                        <NavLink to="/admin/customers" className={navLinkClass}>
                            <FaUserFriends className="w-4 text-base group-hover:text-teal-400 transition-colors" />
                            <span>Customers</span>
                        </NavLink>
                    </div>
                </div>

                {/* Operations */}
                <div>
                    <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Operations</p>
                    <div className="space-y-1">
                        <NavLink to="/admin/vehicles" className={navLinkClass}>
                            <FaCarSide className="w-4 text-base group-hover:text-teal-400 transition-colors" />
                            <span>Vehicles</span>
                            {/* Glowing "New" Badge */}
                            <span className="ml-auto rounded-md border border-teal-500/30 bg-teal-500/10 px-2 py-0.5 text-[9px] font-bold tracking-wider text-teal-400 shadow-[0_0_10px_rgba(20,184,166,0.15)]">
                                NEW
                            </span>
                        </NavLink>
                        <NavLink to="/admin/inventory" className={navLinkClass}>
                            <FaBoxes className="w-4 text-base group-hover:text-teal-400 transition-colors" />
                            <span>Inventory</span>
                            <span className="ml-auto rounded-md border border-teal-500/30 bg-teal-500/10 px-2 py-0.5 text-[9px] font-bold tracking-wider text-teal-400 shadow-[0_0_10px_rgba(20,184,166,0.15)]">
                                NEW
                            </span>
                        </NavLink>
                        <NavLink to="/admin/bookingRequests" className={navLinkClass}>
                            <FaClipboardList className="w-4 text-base group-hover:text-teal-400 transition-colors" />
                            <span>Booking Requests</span>
                        </NavLink>
                        <NavLink to="/admin/bookings" className={navLinkClass}>
                            <FaClipboardList className="w-4 text-base group-hover:text-teal-400 transition-colors" />
                            <span>Bookings</span>
                        </NavLink>
                    </div>
                </div>

                {/* System */}
                <div>
                    <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">System</p>
                    <NavLink to="/admin/settings" className={navLinkClass}>
                        <FaCog className="w-4 text-base group-hover:text-teal-400 transition-colors" />
                        <span>Settings</span>
                    </NavLink>
                </div>
            </nav>

            {/* Footer */}
            <div className="border-t border-white/5 px-4 py-4 text-[11px] font-medium text-slate-500 tracking-wide">
                © 2026 TransportHub
            </div>
        </aside>
    );
}

export default Sidebar;
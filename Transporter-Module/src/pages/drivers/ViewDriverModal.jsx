import { X, User, Phone, ShieldCheck, CalendarDays } from "lucide-react";

export default function ViewDriverModal({ open, setOpen, driver }) {
    if (!open || !driver) return null;

    // Status badge helper (same as VehicleDetailsModal)
    const getStatusBadge = (status) => {
        switch (status) {
            case "Available":
                return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.15)]";
            case "On Trip":
                return "border-blue-500/30 bg-blue-500/10 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.15)]";
            case "Inactive":
                return "border-rose-500/30 bg-rose-500/10 text-rose-400 shadow-[0_0_10px_rgba(239,68,68,0.15)]";
            default:
                return "border-slate-500/30 bg-slate-500/10 text-slate-400";
        }
    };

    return (
        // Dark Backdrop with Blur
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050810]/80 p-4 backdrop-blur-sm">

            {/* Modal Container - Premium Dark Glass */}
            <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] shadow-2xl">

                {/* Top Accent Glow Line */}
                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-transparent opacity-80" />

                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/5 px-6 py-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                            <User size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white tracking-tight">Driver Details</h2>
                            <p className="text-xs text-slate-400 mt-0.5">Complete driver information</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setOpen(false)}
                        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6">

                    {/* Top Highlight Card */}
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-500/10 text-teal-400 text-lg font-bold border border-teal-500/20 shadow-[0_0_15px_rgba(20,184,166,0.15)]">
                                {driver.driver_name?.charAt(0)?.toUpperCase()}
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Driver Name</p>
                                <h3 className="mt-1 text-xl font-bold text-white">
                                    {driver.driver_name}
                                </h3>
                                <p className="mt-0.5 font-mono text-[11px] font-semibold text-teal-400/80 uppercase tracking-wider">
                                    ID: {driver.driver_id}
                                </p>
                            </div>
                        </div>
                        <span className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${getStatusBadge(driver.status)}`}>
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
                                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
                            </span>
                            {driver.status}
                        </span>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                        {/* Driver Name */}
                        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                            <div className="mb-1.5 flex items-center gap-1.5 text-slate-500">
                                <User size={12} />
                                <p className="text-[10px] font-bold uppercase tracking-widest">Driver Name</p>
                            </div>
                            <p className="text-sm font-semibold text-white">{driver.driver_name}</p>
                        </div>

                        {/* Mobile Number */}
                        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                            <div className="mb-1.5 flex items-center gap-1.5 text-slate-500">
                                <Phone size={12} />
                                <p className="text-[10px] font-bold uppercase tracking-widest">Mobile Number</p>
                            </div>
                            <p className="font-mono text-sm font-semibold text-slate-200">{driver.mobile_number}</p>
                        </div>

                        {/* Status */}
                        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 sm:col-span-2">
                            <div className="mb-2 flex items-center gap-1.5 text-slate-500">
                                <ShieldCheck size={12} />
                                <p className="text-[10px] font-bold uppercase tracking-widest">Current Status</p>
                            </div>
                            <span className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${getStatusBadge(driver.status)}`}>
                                <span className="relative flex h-1.5 w-1.5">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
                                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
                                </span>
                                {driver.status}
                            </span>
                        </div>

                        {/* Created At */}
                        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 sm:col-span-2">
                            <div className="mb-1.5 flex items-center gap-1.5 text-slate-500">
                                <CalendarDays size={12} />
                                <p className="text-[10px] font-bold uppercase tracking-widest">Created At</p>
                            </div>
                            <p className="text-xs font-medium text-slate-300">
                                {new Date(driver.created_at).toLocaleString("en-IN", {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit"
                                })}
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 flex justify-end border-t border-white/5 pt-4">
                        <button
                            onClick={() => setOpen(false)}
                            className="rounded-xl border border-white/10 bg-transparent px-6 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
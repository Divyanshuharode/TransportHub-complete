import { X, Truck, Hash, Weight, UserRound, MapPin, Car } from "lucide-react";

export default function VehicleViewModal({ open, setOpen, vehicle }) {
    if (!open || !vehicle) return null;

    const getStatusBadge = (status) => {
        switch (status?.toUpperCase()) {
            case "AVAILABLE":
                return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.15)]";
            case "ON_TRIP":
                return "border-blue-500/30 bg-blue-500/10 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.15)]";
            case "MAINTENANCE":
                return "border-amber-500/30 bg-amber-500/10 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)]";
            default:
                return "border-slate-500/30 bg-slate-500/10 text-slate-400";
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-[#050810]/80 p-4 pt-10 sm:pt-16 backdrop-blur-sm overflow-y-auto">

            {/* Modal Container */}
            <div className="relative flex flex-col w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] shadow-2xl my-auto sm:my-0">

                {/* Top Accent Glow Line */}
                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-transparent opacity-80 z-10" />

                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/5 px-6 py-5 shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                            <Car size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white tracking-tight">Vehicle Details</h2>
                            <p className="text-xs text-slate-400 mt-0.5">Complete vehicle information</p>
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
                        <div className="min-w-0 flex-1">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Vehicle Number</p>
                            <h3 className="font-mono text-xl font-bold uppercase tracking-wider text-teal-400 break-all">
                                {vehicle.vehicle_number || "-"}
                            </h3>
                        </div>
                        <span className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider shrink-0 ${getStatusBadge(vehicle.status)}`}>
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
                                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
                            </span>
                            {vehicle.status?.replace("_", " ") || "-"}
                        </span>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                        {/* Vehicle ID */}
                        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                            <div className="mb-1.5 flex items-center gap-1.5 text-slate-500">
                                <Hash size={12} />
                                <p className="text-[10px] font-bold uppercase tracking-widest">Vehicle ID</p>
                            </div>
                            <p className="font-mono text-xs leading-relaxed font-semibold text-slate-200 break-all">
                                {vehicle.vehicle_id || "-"}
                            </p>
                        </div>

                        {/* Vehicle Type */}
                        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                            <div className="mb-1.5 flex items-center gap-1.5 text-slate-500">
                                <Truck size={12} />
                                <p className="text-[10px] font-bold uppercase tracking-widest">Vehicle Type</p>
                            </div>
                            <p className="text-sm font-semibold text-white">{vehicle.vehicle_type || "-"}</p>
                        </div>

                        {/* Capacity */}
                        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                            <div className="mb-1.5 flex items-center gap-1.5 text-slate-500">
                                <Weight size={12} />
                                <p className="text-[10px] font-bold uppercase tracking-widest">Capacity</p>
                            </div>
                            <p className="text-sm font-semibold text-white">{vehicle.capacity ? `${vehicle.capacity} Ton` : "-"}</p>
                        </div>

                        {/* Transporter Name */}
                        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                            <div className="mb-1.5 flex items-center gap-1.5 text-slate-500">
                                <UserRound size={12} />
                                <p className="text-[10px] font-bold uppercase tracking-widest">Transporter</p>
                            </div>
                            <p className="text-sm font-semibold text-white truncate" title={vehicle.transporter_name}>
                                {vehicle.transporter_name || "-"}
                            </p>
                        </div>

                        {/* Transporter ID */}
                        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                            <div className="mb-1.5 flex items-center gap-1.5 text-slate-500">
                                <Hash size={12} />
                                <p className="text-[10px] font-bold uppercase tracking-widest">Transporter ID</p>
                            </div>
                            <p className="font-mono text-xs leading-relaxed font-semibold text-slate-200 break-all">
                                {vehicle.transporter_id || "-"}
                            </p>
                        </div>

                        {/* Driver ID */}
                        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                            <div className="mb-1.5 flex items-center gap-1.5 text-slate-500">
                                <UserRound size={12} />
                                <p className="text-[10px] font-bold uppercase tracking-widest">Driver ID</p>
                            </div>
                            <p className="font-mono text-xs leading-relaxed font-semibold text-slate-200 break-all">
                                {vehicle.driver_id || "-"}
                            </p>
                        </div>

                        {/* Location */}
                        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 sm:col-span-2">
                            <div className="mb-1.5 flex items-center gap-1.5 text-slate-500">
                                <MapPin size={12} />
                                <p className="text-[10px] font-bold uppercase tracking-widest">Location</p>
                            </div>
                            <p className="text-sm font-semibold text-white">{vehicle.location || "-"}</p>
                        </div>

                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-end border-t border-white/5 p-5 shrink-0 bg-[#0a0f1c]">
                    <button
                        onClick={() => setOpen(false)}
                        className="rounded-xl border border-white/10 bg-transparent px-6 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
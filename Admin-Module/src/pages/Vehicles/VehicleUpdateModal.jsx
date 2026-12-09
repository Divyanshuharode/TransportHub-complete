import { useEffect, useState } from "react";
import { X, Truck, Hash, Weight, UserRound, ShieldCheck, Car, Save } from "lucide-react";

export default function VehicleUpdateModal({ open, setOpen, vehicle, onUpdate }) {
    const [formData, setFormData] = useState({
        vehicle_number: "",
        vehicle_type: "Pickup",
        capacity: "",
        transporter_id: "",
        status: "AVAILABLE"
    });

    useEffect(() => {
        if (vehicle) {
            setFormData({
                vehicle_number: vehicle.vehicle_number || "",
                vehicle_type: vehicle.vehicle_type || "Pickup",
                capacity: vehicle.capacity || "",
                transporter_id: vehicle.transporter_id || "",
                status: vehicle.status || "AVAILABLE"
            });
        }
    }, [vehicle]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await onUpdate(vehicle.vehicle_id, formData);
        if (success) setOpen(false);
    };

    if (!open || !vehicle) return null;

    return (
        // Dark Backdrop with Blur
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050810]/80 p-4 backdrop-blur-sm">

            {/* Modal Container - Premium Dark Glass */}
            <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] shadow-2xl">

                {/* Top Accent Glow Line */}
                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-transparent opacity-80" />

                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/5 p-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                            <Car size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white tracking-tight">Update Vehicle</h2>
                            <p className="text-xs text-slate-400 mt-0.5">
                                Editing <span className="font-mono text-teal-400 font-semibold">{vehicle.vehicle_number}</span>
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={() => setOpen(false)}
                        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-5 space-y-4">

                    {/* Vehicle Number */}
                    <div>
                        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                            Vehicle Number
                        </label>
                        <div className="relative group">
                            <Hash size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                            <input
                                name="vehicle_number"
                                value={formData.vehicle_number}
                                onChange={handleChange}
                                required
                                className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm font-mono text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                            />
                        </div>
                    </div>

                    {/* Vehicle Type */}
                    <div>
                        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                            Vehicle Type
                        </label>
                        <div className="relative group">
                            <Truck size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none transition-colors group-focus-within:text-teal-400" />
                            <select
                                name="vehicle_type"
                                value={formData.vehicle_type}
                                onChange={handleChange}
                                className="w-full appearance-none rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                            >
                                <option value="Pickup" className="bg-[#0a0f1c]">Pickup</option>
                                <option value="Truck" className="bg-[#0a0f1c]">Truck</option>
                                <option value="Mini Truck" className="bg-[#0a0f1c]">Mini Truck</option>
                                <option value="Container" className="bg-[#0a0f1c]">Container</option>
                                <option value="Trailer" className="bg-[#0a0f1c]">Trailer</option>
                            </select>
                        </div>
                    </div>

                    {/* Capacity */}
                    <div>
                        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                            Capacity (Ton)
                        </label>
                        <div className="relative group">
                            <Weight size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                            <input
                                type="number"
                                name="capacity"
                                value={formData.capacity}
                                onChange={handleChange}
                                required
                                className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                            />
                        </div>
                    </div>

                    {/* Transporter ID */}
                    <div>
                        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                            Transporter ID
                        </label>
                        <div className="relative group">
                            <UserRound size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                            <input
                                name="transporter_id"
                                value={formData.transporter_id}
                                onChange={handleChange}
                                required
                                className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm font-mono text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                            />
                        </div>
                    </div>

                    {/* Status */}
                    <div>
                        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                            Status
                        </label>
                        <div className="relative group">
                            <ShieldCheck size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none transition-colors group-focus-within:text-teal-400" />
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full appearance-none rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                            >
                                <option value="AVAILABLE" className="bg-[#0a0f1c]">Available</option>
                                <option value="ON_TRIP" className="bg-[#0a0f1c]">On Trip</option>
                                <option value="MAINTENANCE" className="bg-[#0a0f1c]">Maintenance</option>
                            </select>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            className="rounded-xl border border-white/10 bg-transparent px-5 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_15px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 hover:shadow-[0_0_25px_rgba(20,184,166,0.5)]"
                        >
                            <Save size={16} className="transition-transform group-hover:scale-110" />
                            Update Vehicle
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
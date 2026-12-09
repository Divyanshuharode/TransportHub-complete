import { useState } from "react";
import { X, User, Phone, Save, UserPlus, ShieldCheck } from "lucide-react";

export default function AddDriverModal({ open, setOpen, onSave }) {
    const [formData, setFormData] = useState({ driver_name: "", mobile_number: "", status: "Available" });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await onSave(formData);
        if (success) setFormData({ driver_name: "", mobile_number: "", status: "Available" });
    };

    if (!open) return null;

    return (
        // Dark Backdrop with Blur
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050810]/80 p-4 backdrop-blur-sm">

            {/* Modal Container */}
            <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] shadow-2xl">

                {/* Top Accent Glow Line */}
                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-transparent opacity-80" />

                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/5 p-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                            <UserPlus size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white tracking-tight">Add New Driver</h2>
                            <p className="text-xs text-slate-400 mt-0.5">Register a new driver to your fleet.</p>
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

                    {/* Driver Name */}
                    <div>
                        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                            Driver Name
                        </label>
                        <div className="relative group">
                            <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                            <input
                                name="driver_name"
                                value={formData.driver_name}
                                onChange={handleChange}
                                placeholder="Enter driver name"
                                required
                                className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                            />
                        </div>
                    </div>

                    {/* Mobile Number */}
                    <div>
                        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                            Mobile Number
                        </label>
                        <div className="relative group">
                            <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                            <input
                                name="mobile_number"
                                value={formData.mobile_number}
                                onChange={handleChange}
                                placeholder="Enter mobile number"
                                required
                                maxLength={15}
                                className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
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
                                <option value="Available" className="bg-[#0a0f1c]">Available</option>
                                <option value="On Trip" className="bg-[#0a0f1c]">On Trip</option>
                                <option value="Inactive" className="bg-[#0a0f1c]">Inactive</option>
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
                            Save Driver
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
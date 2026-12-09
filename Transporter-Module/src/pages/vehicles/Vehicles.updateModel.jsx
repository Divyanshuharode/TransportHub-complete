import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { Truck, X, Hash, Weight, Car, UserRound, Save } from "lucide-react";

export default function VehicleUpdateModal({
    open, setOpen,
    vehicle_number, setvehicle_number,
    vehicle_type, setvehicle_type,
    capacity, setcapacity,
    driver_id, setdriver_id,
    updateVehicle
}) {
    return (
        <Dialog open={open} onClose={setOpen} className="relative z-50">
            <DialogBackdrop className="fixed inset-0 bg-[#050810]/80 backdrop-blur-sm transition-opacity" />

            <div className="fixed inset-0 flex items-center justify-center overflow-y-auto p-4">
                <DialogPanel className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] p-6 shadow-2xl">
                    <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-transparent opacity-80" />

                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20"><Truck size={20} /></div>
                            <div>
                                <DialogTitle className="text-lg font-bold text-white tracking-tight">Update Vehicle</DialogTitle>
                                <p className="text-xs text-slate-400 mt-0.5">Modify details of this vehicle.</p>
                            </div>
                        </div>
                        <button onClick={() => setOpen(false)} className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"><X size={18} /></button>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">Vehicle Number</label>
                            <div className="relative group">
                                <Hash size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                <input type="text" placeholder="Enter vehicle number" value={vehicle_number || ""} onChange={e => setvehicle_number(e.target.value)} className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm font-mono text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]" />
                            </div>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">Vehicle Type</label>
                            <div className="relative group">
                                <Car size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                <input type="text" placeholder="e.g. 8 Tyre Truck" value={vehicle_type || ""} onChange={e => setvehicle_type(e.target.value)} className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]" />
                            </div>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">Capacity (Ton)</label>
                            <div className="relative group">
                                <Weight size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                <input type="number" step="0.01" placeholder="Enter capacity" value={capacity || ""} onChange={e => setcapacity(e.target.value)} className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]" />
                            </div>
                        </div>

                        {/* <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">Driver ID (Optional)</label>
                            <div className="relative group">
                                <UserRound size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                <input type="text" placeholder="Enter driver ID" value={driver_id || ""} onChange={e => setdriver_id(e.target.value)} className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]" />
                            </div>
                        </div> */}
                    </div>

                    <div className="mt-8 flex justify-end gap-3">
                        <button onClick={() => setOpen(false)} className="rounded-xl border border-white/10 bg-transparent px-5 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white">Cancel</button>
                        <button onClick={updateVehicle} className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_15px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 hover:shadow-[0_0_25px_rgba(20,184,166,0.5)]">
                            <Save size={16} className="transition-transform group-hover:scale-110" />Update Vehicle
                        </button>
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    );
}
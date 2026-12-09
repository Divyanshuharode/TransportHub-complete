import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { ShieldCheck, X, Save, AlertCircle } from "lucide-react";

function RoleUpdateModal({ openUpdate, setOpenUpdate, Rid, Rname, setRname, saveRole }) {
    return (
        <Dialog open={openUpdate} onClose={() => setOpenUpdate(false)} className="relative z-50">

            {/* Dark Backdrop with Blur */}
            <div className="fixed inset-0 flex items-center justify-center bg-[#050810]/80 p-4 backdrop-blur-sm">

                {/* Modal Container - Premium Dark Glass */}
                <DialogPanel className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] p-6 shadow-2xl transition-all duration-300">

                    {/* Top Accent Glow Line */}
                    <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-transparent opacity-80" />

                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                                <ShieldCheck size={20} />
                            </div>
                            <DialogTitle className="text-lg font-bold text-white tracking-tight">
                                Update Role
                            </DialogTitle>
                        </div>

                        <button
                            onClick={() => setOpenUpdate(false)}
                            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    {/* Form Body */}
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                Role Name
                            </label>
                            <span className="text-[10px] text-slate-500 font-mono bg-white/5 px-2 py-0.5 rounded border border-white/5">
                                ID: {Rid || "N/A"}
                            </span>
                        </div>

                        <input
                            type="text"
                            value={Rname}
                            onChange={(e) => setRname(e.target.value)}
                            placeholder="Enter role name"
                            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                        />

                        {!Rname && (
                            <p className="mt-2 text-xs font-medium text-amber-400 flex items-center gap-1">
                                <AlertCircle size={12} /> Role name cannot be empty
                            </p>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex justify-end gap-3">
                        <button
                            onClick={() => setOpenUpdate(false)}
                            className="rounded-xl border border-white/10 bg-transparent px-5 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={() => saveRole(Rid)}
                            className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_15px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 hover:shadow-[0_0_25px_rgba(20,184,166,0.5)]"
                        >
                            <Save size={16} className="transition-transform group-hover:scale-110" />
                            Save Changes
                        </button>
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    );
}

export default RoleUpdateModal;
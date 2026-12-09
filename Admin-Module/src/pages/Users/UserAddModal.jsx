import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { UserPlus, X, User, Mail, Lock, ShieldCheck } from "lucide-react";

export default function UserAddModal({ open, setOpen, name, setname, email, setemail, pass, setpass, allRoles, Role, setRole, addUser }) {
    return (
        <Dialog open={open} onClose={setOpen} className="relative z-50">
            {/* Dark Backdrop with Blur */}
            <DialogBackdrop className="fixed inset-0 bg-[#050810]/80 backdrop-blur-sm transition-opacity" />

            <div className="fixed inset-0 flex items-center justify-center overflow-y-auto p-4">
                {/* Modal Container - Premium Dark Glass */}
                <DialogPanel className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] p-6 shadow-2xl transition-all duration-300">

                    {/* Top Accent Glow Line */}
                    <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-transparent opacity-80" />

                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                                <UserPlus size={20} />
                            </div>
                            <div>
                                <DialogTitle className="text-lg font-bold text-white tracking-tight">
                                    Add New User
                                </DialogTitle>
                                <p className="text-xs text-slate-400 mt-0.5">Create a new system account.</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setOpen(false)}
                            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    {/* Form Fields */}
                    <div className="space-y-4">

                        {/* Full Name */}
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                Full Name
                            </label>
                            <div className="relative group">
                                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                <input
                                    type="text"
                                    placeholder="Enter full name"
                                    value={name || ""}
                                    onChange={(e) => setname(e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                Email Address
                            </label>
                            <div className="relative group">
                                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                <input
                                    type="email"
                                    placeholder="Ex- user12@gmail.com"
                                    value={email || ""}
                                    onChange={(e) => setemail(e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                Password
                            </label>
                            <div className="relative group">
                                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                <input
                                    type="password"
                                    placeholder="Enter password"
                                    value={pass || ""}
                                    onChange={(e) => setpass(e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                                />
                            </div>
                        </div>

                        {/* Role Select */}
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                Assign Role
                            </label>
                            <div className="relative group">
                                <ShieldCheck size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none transition-colors group-focus-within:text-teal-400" />
                                <select
                                    value={Role}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="w-full appearance-none rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                                >
                                    <option value="" className="bg-[#0a0f1c] text-slate-400">Select role</option>
                                    {allRoles.map((item) => (
                                        <option key={item.role_id} value={item.role_id} className="bg-[#0a0f1c] text-white">
                                            {item.role_name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex justify-end gap-3">
                        <button
                            onClick={() => setOpen(false)}
                            className="rounded-xl border border-white/10 bg-transparent px-5 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={addUser}
                            className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_15px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 hover:shadow-[0_0_25px_rgba(20,184,166,0.5)]"
                        >
                            Save User
                        </button>
                    </div>

                </DialogPanel>
            </div>
        </Dialog>
    );
}
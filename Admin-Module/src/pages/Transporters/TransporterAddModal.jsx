import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { Truck, X, User, Mail, Phone, Lock } from "lucide-react";

export default function TransporterAddModal({
    open,
    setOpen,
    name,
    setname,
    email,
    setemail,
    mobile,
    setmobile,
    pass,
    setpass,
    addTransporter
}) {

    return (
        <Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">

            <DialogBackdrop className="fixed inset-0 bg-[#050810]/80 backdrop-blur-sm" />

            <div className="fixed inset-0 flex items-center justify-center overflow-y-auto p-4">

                <DialogPanel className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] p-6 shadow-2xl">

                    <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-transparent" />

                    {/* Header */}
                    <div className="mb-6 flex items-center justify-between">

                        <div className="flex items-center gap-3">

                            <div className="rounded-xl border border-teal-500/20 bg-teal-500/10 p-2.5 text-teal-400">
                                <Truck size={20} />
                            </div>

                            <div>
                                <DialogTitle className="text-lg font-bold text-white">
                                    Add New Transporter
                                </DialogTitle>

                                <p className="mt-1 text-xs text-slate-400">
                                    Register a new transport partner.
                                </p>
                            </div>

                        </div>

                        <button onClick={() => setOpen(false)}>
                            <X size={18} className="text-slate-400 hover:text-white" />
                        </button>

                    </div>


                    {/* Form */}
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            addTransporter();
                        }}
                        className="space-y-4"
                    >

                        {/* Name */}
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase text-slate-400">
                                Transporter Name
                            </label>

                            <div className="relative">
                                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />

                                <input
                                    type="text"
                                    required
                                    minLength={2}
                                    placeholder="Enter transporter name"
                                    value={name || ""}
                                    onChange={(e) => setname(e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-teal-500/50"
                                />
                            </div>
                        </div>


                        {/* Email */}
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase text-slate-400">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />

                                <input
                                    type="email"
                                    required
                                    placeholder="Enter email address"
                                    value={email || ""}
                                    onChange={(e) => setemail(e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-teal-500/50"
                                />
                            </div>
                        </div>


                        {/* Mobile */}
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase text-slate-400">
                                Mobile Number
                            </label>

                            <div className="relative">
                                <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />

                                <input
                                    type="tel"
                                    required
                                    minLength={10}
                                    maxLength={12}
                                    placeholder="Enter mobile number"
                                    value={mobile || ""}
                                    onChange={(e) => setmobile(e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-teal-500/50"
                                />
                            </div>
                        </div>


                        {/* Password */}
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase text-slate-400">
                                Password
                            </label>

                            <div className="relative">
                                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />

                                <input
                                    type="password"
                                    required
                                    minLength={8}
                                    placeholder="Enter password"
                                    value={pass || ""}
                                    onChange={(e) => setpass(e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-teal-500/50"
                                />
                            </div>
                        </div>


                        {/* Actions */}
                        <div className="mt-8 flex justify-end gap-3">

                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                className="rounded-xl border border-white/10 px-5 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/5"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] hover:bg-teal-400"
                            >
                                Save Transporter
                            </button>

                        </div>

                    </form>

                </DialogPanel>

            </div>
        </Dialog>
    );
} 
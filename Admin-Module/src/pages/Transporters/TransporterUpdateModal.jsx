import { Truck, X, User, Mail, Phone, Save } from "lucide-react";

export default function TransporterUpdateModal({
    open,
    setOpen,
    selectedTransporter,
    setSelectedTransporter,
    updateTransporter
}) {

    if (!open || !selectedTransporter) return null;

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050810]/80 p-4 backdrop-blur-sm">

            <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] p-6 shadow-2xl">

                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-transparent" />


                {/* Header */}
                <div className="mb-6 flex items-center justify-between">

                    <div className="flex items-center gap-3">

                        <div className="rounded-xl border border-teal-500/20 bg-teal-500/10 p-2.5 text-teal-400">
                            <Truck size={20} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-white">
                                Update Transporter
                            </h2>

                            <p className="mt-1 text-xs text-slate-400">
                                Modify partner details.
                            </p>
                        </div>

                    </div>

                    <button onClick={() => setOpen(false)}>
                        <X size={18} className="text-slate-400 hover:text-white" />
                    </button>

                </div>


                {/* Form */}
                <div className="space-y-4">

                    {/* Name */}
                    <div>
                        <label className="mb-1.5 block text-[11px] font-bold uppercase text-slate-400">
                            Transporter Name
                        </label>

                        <div className="relative">
                            <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />

                            <input
                                type="text"
                                value={selectedTransporter.transporter_name || ""}
                                onChange={(e) => setSelectedTransporter({
                                    ...selectedTransporter,
                                    transporter_name: e.target.value
                                })}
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
                                value={selectedTransporter.email || ""}
                                onChange={(e) => setSelectedTransporter({
                                    ...selectedTransporter,
                                    email: e.target.value
                                })}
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
                                value={selectedTransporter.mobile_number || ""}
                                onChange={(e) => setSelectedTransporter({
                                    ...selectedTransporter,
                                    mobile_number: e.target.value
                                })}
                                className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-teal-500/50"
                            />
                        </div>
                    </div>

                </div>


                {/* Actions */}
                <div className="mt-8 flex justify-end gap-3">

                    <button
                        onClick={() => setOpen(false)}
                        className="rounded-xl border border-white/10 px-5 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/5"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={updateTransporter}
                        className="flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] hover:bg-teal-400"
                    >
                        <Save size={16} />
                        Update Transporter
                    </button>

                </div>

            </div>

        </div>
    );
}
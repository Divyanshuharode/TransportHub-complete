import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { X, User, Mail, Phone, ShieldCheck, CalendarDays, Hash, Eye } from "lucide-react";

function CustomerViewModal({ open, setOpen, customer }) {
    if (!customer) return null;

    // Status badge helper
    const getStatusBadge = (status) => {
        switch (status?.toUpperCase()) {
            case "ACTIVE":
                return "border-teal-500/30 bg-teal-500/10 text-teal-400 shadow-[0_0_10px_rgba(20,184,166,0.15)]";
            case "BLOCKED":
                return "border-rose-500/30 bg-rose-500/10 text-rose-400 shadow-[0_0_10px_rgba(239,68,68,0.15)]";
            case "INACTIVE":
                return "border-slate-500/30 bg-slate-500/10 text-slate-400";
            default:
                return "border-slate-500/30 bg-slate-500/10 text-slate-400";
        }
    };

    return (
        <Dialog open={open} onClose={setOpen} className="relative z-50">

            {/* Dark Backdrop with Blur */}
            <DialogBackdrop className="fixed inset-0 bg-[#050810]/80 backdrop-blur-sm transition-opacity" />

            <div className="fixed inset-0 flex items-center justify-center overflow-y-auto p-4">

                {/* Modal Container - Premium Dark Glass */}
                <DialogPanel className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] shadow-2xl">

                    {/* Top Accent Glow Line */}
                    <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-transparent opacity-80" />

                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-white/5 px-6 py-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                                <Eye size={20} />
                            </div>
                            <div>
                                <DialogTitle className="text-lg font-bold text-white tracking-tight">
                                    Customer Details
                                </DialogTitle>
                                <p className="text-xs text-slate-400 mt-0.5">View complete customer information.</p>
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

                        {/* Profile Highlight Card */}
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-500/10 text-teal-400 text-xl font-bold border border-teal-500/20 shadow-[0_0_15px_rgba(20,184,166,0.15)]">
                                    {customer.customer_name?.charAt(0)?.toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-lg">{customer.customer_name}</h3>
                                    <p className="text-slate-400 text-xs mt-0.5 font-mono">
                                        ID: {customer.customer_id ? customer.customer_id.slice(0, 8) : "-"}
                                    </p>
                                </div>
                            </div>
                            <span className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${getStatusBadge(customer.account_status)}`}>
                                <span className="relative flex h-1.5 w-1.5">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
                                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
                                </span>
                                {customer.account_status || "-"}
                            </span>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                            {/* Email */}
                            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 sm:col-span-2">
                                <div className="mb-1.5 flex items-center gap-1.5 text-slate-500">
                                    <Mail size={12} />
                                    <p className="text-[10px] font-bold uppercase tracking-widest">Email Address</p>
                                </div>
                                <p className="text-sm font-semibold text-teal-400 break-all">{customer.email || "-"}</p>
                            </div>

                            {/* Mobile */}
                            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                <div className="mb-1.5 flex items-center gap-1.5 text-slate-500">
                                    <Phone size={12} />
                                    <p className="text-[10px] font-bold uppercase tracking-widest">Mobile Number</p>
                                </div>
                                <p className="text-sm font-semibold text-white">{customer.mobile_number || "-"}</p>
                            </div>

                            {/* Role */}
                            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                <div className="mb-1.5 flex items-center gap-1.5 text-slate-500">
                                    <ShieldCheck size={12} />
                                    <p className="text-[10px] font-bold uppercase tracking-widest">Role</p>
                                </div>
                                <p className="text-sm font-semibold text-white">{customer.role || "CUSTOMER"}</p>
                            </div>

                            {/* Created At */}
                            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 sm:col-span-2">
                                <div className="mb-1.5 flex items-center gap-1.5 text-slate-500">
                                    <CalendarDays size={12} />
                                    <p className="text-[10px] font-bold uppercase tracking-widest">Created At</p>
                                </div>
                                <p className="text-sm font-medium text-slate-300">
                                    {customer.created_at
                                        ? new Date(customer.created_at).toLocaleString("en-IN", {
                                            day: "2-digit", month: "short", year: "numeric",
                                            hour: "2-digit", minute: "2-digit"
                                        })
                                        : "-"}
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
                </DialogPanel>
            </div>
        </Dialog>
    );
}

export default CustomerViewModal;
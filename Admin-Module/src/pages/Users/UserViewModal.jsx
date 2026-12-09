import { useEffect, useState } from "react";
import moment from "moment";
import { User, Mail, ShieldCheck, Calendar, Hash, X, CheckCircle2, XCircle } from "lucide-react";
import { getUsersById } from "../../services/user.service";

export default function UserViewModal({ open, setOpen, userId }) {
    const [user, setUser] = useState(null);

    async function getUserById(userId) {
        try {
            const res = await getUsersById(userId);
            setUser(res.data.data);
        } catch (err) {
            console.log(err);
            setUser(null);
        }
    }

    useEffect(() => {
        if (open) getUserById(userId);
    }, [userId, open]);

    if (!open) return null;

    return (
        // Dark Backdrop with Blur
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050810]/80 p-4 backdrop-blur-sm">

            {/* Modal Container - Premium Dark Glass */}
            <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] shadow-2xl">

                {/* Top Accent Glow Line */}
                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-transparent opacity-80" />

                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/5 px-6 py-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                            <User size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white tracking-tight">User Details</h2>
                            <p className="text-xs text-slate-400 mt-0.5">Account information and access status.</p>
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
                    {user && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            {/* User ID */}
                            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                                    <Hash size={12} /> User ID
                                </label>
                                <p className="font-mono text-sm font-semibold text-white">{user.user_id}</p>
                            </div>

                            {/* Full Name */}
                            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                                    <User size={12} /> Full Name
                                </label>
                                <p className="text-sm font-semibold text-white">{user.full_name}</p>
                            </div>

                            {/* Email */}
                            <div className="sm:col-span-2 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                                    <Mail size={12} /> Email Address
                                </label>
                                <p className="text-sm font-semibold text-teal-400">{user.email}</p>
                            </div>

                            {/* Account Status */}
                            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">
                                    <CheckCircle2 size={12} /> Account Status
                                </label>
                                <span className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-bold uppercase tracking-wider ${user.account_status === "Active"
                                        ? "border-teal-500/30 bg-teal-500/10 text-teal-400 shadow-[0_0_10px_rgba(20,184,166,0.15)]"
                                        : "border-rose-500/30 bg-rose-500/10 text-rose-400"
                                    }`}>
                                    <span className="relative flex h-1.5 w-1.5">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
                                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
                                    </span>
                                    {user.account_status}
                                </span>
                            </div>

                            {/* Role */}
                            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">
                                    <ShieldCheck size={12} /> Assigned Role
                                </label>
                                <span className="inline-flex items-center gap-1.5 rounded-md border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-violet-400">
                                    {user.role_name}
                                </span>
                            </div>

                            {/* Created At */}
                            <div className="sm:col-span-2 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                                    <Calendar size={12} /> Created At
                                </label>
                                <p className="text-sm font-medium text-slate-300">
                                    {moment(user.created_at).format("MMM D, YYYY · h:mm a")}
                                </p>
                            </div>
                        </div>
                    )}

                    {!user && (
                        <div className="flex flex-col items-center justify-center py-10 text-center">
                            <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-500 border-t-transparent mb-3"></div>
                            <p className="text-sm text-slate-400">Loading user details...</p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex justify-end border-t border-white/5 px-6 py-4">
                    <button
                        onClick={() => setOpen(false)}
                        className="rounded-xl border border-white/10 bg-transparent px-5 py-2 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
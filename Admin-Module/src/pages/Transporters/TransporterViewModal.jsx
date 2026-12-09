import { useState } from "react";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { X, Truck, User, Mail, Phone, ShieldCheck, Hash, FileCheck, Building2, MapPin, FileText } from "lucide-react";

// 🔥 Helper: Status Colors
const getStatusColor = (status) => {
    const colors = {
        ACTIVE: "teal", APPROVED: "teal",
        PENDING: "amber",
        INACTIVE: "slate",
        REJECTED: "rose", BLOCKED: "rose"
    };
    return colors[status] || "slate";
};

// 🔥 Reusable: Status Badge Component
const StatusBadge = ({ status }) => {
    const color = getStatusColor(status);
    const style = {
        teal: "border-teal-500/30 bg-teal-500/10 text-teal-400",
        amber: "border-amber-500/30 bg-amber-500/10 text-amber-400",
        rose: "border-rose-500/30 bg-rose-500/10 text-rose-400",
        slate: "border-slate-500/30 bg-slate-500/10 text-slate-400"
    }[color];
    return (
        <span className={`rounded-md border px-2.5 py-1 text-[10px] font-bold uppercase ${style}`}>
            {status || "INACTIVE"}
        </span>
    );
};

// 🔥 Reusable: Detail Card Component
const DetailCard = ({ icon: Icon, label, value, full = false }) => (
    <div className={`${full ? "sm:col-span-2" : ""} rounded-lg border border-white/5 bg-white/[0.02] p-2.5`}>
        <label className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            <Icon size={10} /> {label}
        </label>
        <p className="break-all text-xs font-semibold text-white">{value || "—"}</p>
    </div>
);

// 🔥 Reusable: Document Preview Component
const DocumentCard = ({ title, url }) => {
    const [error, setError] = useState(false);
    const isPdf = url?.toLowerCase().includes(".pdf") || url?.toLowerCase().includes("format=pdf");

    if (!url) return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-3 h-28">
            <FileText size={20} className="text-slate-500 mb-2" />
            <p className="text-[10px] font-bold text-slate-400">{title}</p>
            <p className="text-[9px] text-slate-500">Not uploaded</p>
        </div>
    );

    return (
        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 flex flex-col h-28">
            <p className="mb-2 flex items-center gap-1.5 text-[10px] font-bold text-slate-300">
                <FileText size={12} className="text-teal-400" /> {title}
            </p>
            <div className="flex-1 flex items-center justify-center overflow-hidden">
                {isPdf ? (
                    <a href={url} target="_blank" rel="noreferrer" className="flex w-full h-full items-center justify-center rounded-md border border-teal-500/20 bg-teal-500/10 text-xs font-semibold text-teal-400 hover:bg-teal-500/20">Open PDF</a>
                ) : error ? (
                    <div className="flex w-full h-full items-center justify-center rounded-md bg-black/30 text-xs text-rose-400">Error</div>
                ) : (
                    <a href={url} target="_blank" rel="noreferrer" className="w-full h-full block">
                        <img src={url} alt={title} onError={() => setError(true)} className="h-full w-full rounded-md bg-black/30 object-cover" />
                    </a>
                )}
            </div>
        </div>
    );
};

export default function TransporterViewModal({ open, setOpen, transporter }) {
    if (!transporter) return null;

    // 🔥 Data Arrays for Mapping
    const basicInfo = [
        { icon: Hash, label: "Transporter ID", value: transporter.transporter_id },
        { icon: User, label: "Owner Name", value: transporter.owner_name },
        { icon: Mail, label: "Email Address", value: transporter.email },
        { icon: Phone, label: "Mobile Number", value: transporter.mobile_number },
    ];

    const addressInfo = [
        { icon: MapPin, label: "City & State", value: `${transporter.city || ""}, ${transporter.state || ""}` },
        { icon: Hash, label: "Pincode", value: transporter.pincode },
        { icon: MapPin, label: "Full Address", value: `${transporter.address || ""} ${transporter.landmark ? `(${transporter.landmark})` : ""}`, full: true },
    ];

    const documents = [
        { title: "Aadhaar Card", url: transporter.aadhar_image },
        { title: "PAN Card", url: transporter.pancard_image },
    ];

    return (
        <Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">
            <DialogBackdrop className="fixed inset-0 bg-[#050810]/80 backdrop-blur-sm" />

            <div className="fixed inset-0 flex items-center justify-center overflow-y-auto p-4">
                <DialogPanel className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] shadow-2xl">
                    <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-blue-500 via-teal-500 to-transparent" />

                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-white/5 px-5 py-3">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20"><Truck size={16} /></div>
                            <div>
                                <DialogTitle className="text-base font-bold text-white tracking-tight">Transporter Profile</DialogTitle>
                                <p className="text-[10px] text-slate-400">Detailed information and documents.</p>
                            </div>
                        </div>
                        <button onClick={() => setOpen(false)} className="rounded-lg p-1 text-slate-400 hover:bg-white/5 hover:text-white"><X size={16} /></button>
                    </div>

                    {/* Body */}
                    <div className="p-5 space-y-5">
                        <div className="flex flex-col md:flex-row gap-6">

                            {/* Left Side: Profile Card */}
                            <div className="w-full md:w-[280px] shrink-0">
                                <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-4 flex flex-col items-center">
                                    <div className="h-48 w-full overflow-hidden rounded-xl border border-white/10 bg-[#0a0f1c]">
                                        {transporter.profile_image ? (
                                            <img src={transporter.profile_image} alt="Profile" className="h-full w-full object-cover object-top" />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-teal-500/10 to-blue-600/10 text-teal-400"><User size={64} /></div>
                                        )}
                                    </div>
                                    <h3 className="mt-4 text-lg font-bold text-white text-center">{transporter.transporter_name}</h3>
                                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-1"><Building2 size={12} /> {transporter.company_name || "Company not provided"}</p>
                                    <div className="mt-3 flex flex-wrap gap-2 justify-center">
                                        <StatusBadge status={transporter.account_status} />
                                        <StatusBadge status={transporter.profile_status} />
                                    </div>
                                </div>
                            </div>

                            {/* Right Side: Details Grid */}
                            <div className="flex-1 space-y-4">
                                <div>
                                    <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold text-teal-400 border-b border-white/5 pb-1.5"><User size={14} /> Basic Information</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {basicInfo.map((item, i) => <DetailCard key={i} {...item} />)}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold text-teal-400 border-b border-white/5 pb-1.5 mt-4"><MapPin size={14} /> Address Details</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {addressInfo.map((item, i) => <DetailCard key={i} {...item} />)}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom: Documents */}
                        <div>
                            <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold text-teal-400 border-b border-white/5 pb-1.5"><FileCheck size={14} /> Verification Documents</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {documents.map((doc, i) => <DocumentCard key={i} {...doc} />)}
                            </div>
                        </div>

                        {/* Rejection Reason */}
                        {transporter.profile_status === "REJECTED" && (
                            <div className="rounded-lg border border-rose-500/20 bg-rose-500/10 p-3">
                                <p className="text-[10px] font-bold text-rose-400 uppercase tracking-widest mb-1">Rejection Reason</p>
                                <p className="text-xs text-rose-200">{transporter.profile_rejection_reason || "No reason provided."}</p>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between border-t border-white/5 px-5 py-3">
                        <p className="text-[10px] text-slate-500">Registered On: {transporter.created_at ? new Date(transporter.created_at).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—"}</p>
                        <button onClick={() => setOpen(false)} className="rounded-lg border border-white/10 px-4 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/5 hover:text-white">Close</button>
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    );
}
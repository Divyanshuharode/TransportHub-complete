import { useState } from "react";
import DataTable from "react-data-table-component";
import { FileText, CheckCircle, Clock, XCircle, Upload, Eye, ShieldCheck, RefreshCw } from "lucide-react";

// 🔥 Dark Theme Table Styles
const tableStyles = {
    table: { style: { backgroundColor: "transparent" } },
    headRow: {
        style: {
            backgroundColor: "#050810",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
            minHeight: "48px"
        }
    },
    headCells: {
        style: {
            color: "#94a3b8",
            fontSize: "11px",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em"
        }
    },
    rows: {
        style: {
            backgroundColor: "transparent",
            color: "#cbd5e1",
            fontSize: "13px",
            minHeight: "62px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
            "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                cursor: "pointer"
            }
        },
        highlightOnHoverStyle: {
            backgroundColor: "rgba(255, 255, 255, 0.02)",
            transition: "background-color 0.2s ease",
            borderBottomColor: "rgba(255, 255, 255, 0.05)"
        }
    },
    pagination: {
        style: {
            backgroundColor: "transparent",
            color: "#94a3b8",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
            minHeight: "56px"
        },
        pageButtonsStyle: {
            color: "#94a3b8",
            fill: "#94a3b8",
            "&:hover:not(:disabled)": { backgroundColor: "rgba(20, 184, 166, 0.1)", color: "#14b8a6" },
            "&:focus": { outline: "none" },
        },
    },
    noData: { style: { backgroundColor: "transparent" } },
};

// Status badge helper
const getStatusBadge = (status) => {
    switch (status) {
        case "Verified":
            return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.15)]";
        case "Pending":
            return "border-amber-500/30 bg-amber-500/10 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)]";
        case "Rejected":
            return "border-rose-500/30 bg-rose-500/10 text-rose-400 shadow-[0_0_10px_rgba(239,68,68,0.15)]";
        default:
            return "border-slate-500/30 bg-slate-500/10 text-slate-400";
    }
};

const Document_verification = () => {
    // 🔥 Temporary Dummy Data (API aane par hata denge)
    const [documents, setDocuments] = useState([
        { id: 1, name: "Driving License", number: "DL-MP-2024-12345", date: "20 Oct 2026", status: "Verified" },
        { id: 2, name: "Vehicle Registration (RC)", number: "MP09AB1234", date: "21 Oct 2026", status: "Pending" },
        { id: 3, name: "Insurance Certificate", number: "INS-2026-5678", date: "22 Oct 2026", status: "Verified" },
        { id: 4, name: "Fitness Certificate", number: "FC-MP-9012", date: "22 Oct 2026", status: "Rejected" },
    ]);

    const columns = [
        {
            name: "Document",
            selector: row => row.name,
            sortable: true,
            cell: row => (
                <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20">
                        <FileText size={16} />
                    </div>
                    <span className="font-semibold text-white">{row.name}</span>
                </div>
            )
        },
        {
            name: "Document Number",
            selector: row => row.number,
            sortable: true,
            cell: row => (
                <span className="font-mono text-[11px] font-medium tracking-wider text-slate-300 bg-white/5 px-2 py-1 rounded border border-white/10">
                    {row.number}
                </span>
            )
        },
        {
            name: "Upload Date",
            selector: row => row.date,
            sortable: true,
            cell: row => <span className="text-xs text-slate-400">{row.date}</span>
        },
        {
            name: "Status",
            selector: row => row.status,
            cell: row => (
                <span className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${getStatusBadge(row.status)}`}>
                    <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
                    </span>
                    {row.status}
                </span>
            ),
        },
        {
            name: "Action",
            width: "150px",
            cell: row => (
                <div className="flex items-center gap-2">
                    <button title="View Document" className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 transition-all hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300">
                        <Eye size={15} />
                    </button>

                    {row.status === "Rejected" && (
                        <button className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-teal-400 transition-all hover:border-teal-500/50 hover:bg-teal-500/10 hover:text-teal-300">
                            <RefreshCw size={12} /> Re-upload
                        </button>
                    )}
                </div>
            ),
        },
    ];

    // Dynamic Counters
    const totalDocs = documents.length;
    const verifiedDocs = documents.filter(d => d.status === "Verified").length;
    const pendingDocs = documents.filter(d => d.status === "Pending").length;
    const rejectedDocs = documents.filter(d => d.status === "Rejected").length;

    return (
        <div className="relative min-h-full bg-[#070a13] p-4 sm:p-6 lg:p-8 overflow-hidden">

            {/* Background Ambient Glow */}
            <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-teal-500/5 blur-[120px] rounded-full" />

            <div className="relative z-10">

                {/* Header */}
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
                            <ShieldCheck size={24} className="text-teal-400" />
                            Documents Verification
                        </h1>
                        <p className="mt-1 text-sm text-slate-400">Upload and manage your transport documents.</p>
                    </div>

                    <button className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 hover:shadow-[0_0_30px_rgba(20,184,166,0.5)]">
                        <Upload size={18} className="transition-transform group-hover:-translate-y-0.5" />
                        Upload Document
                    </button>
                </div>

                {/* Stat Cards */}
                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Total */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-slate-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Total Documents</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{totalDocs}</h2>
                            </div>
                            <div className="rounded-xl border border-slate-500/20 bg-slate-500/10 p-3 text-slate-300">
                                <FileText size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-slate-500/10 blur-2xl" />
                    </div>

                    {/* Verified */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-emerald-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Verified</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{verifiedDocs}</h2>
                            </div>
                            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-400">
                                <CheckCircle size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-emerald-500/10 blur-2xl" />
                    </div>

                    {/* Pending */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-amber-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Pending</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{pendingDocs}</h2>
                            </div>
                            <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-amber-400">
                                <Clock size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-amber-500/10 blur-2xl" />
                    </div>

                    {/* Rejected */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-rose-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Rejected</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{rejectedDocs}</h2>
                            </div>
                            <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-rose-400">
                                <XCircle size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-rose-500/10 blur-2xl" />
                    </div>
                </div>

                {/* Info Banner */}
                <div className="mb-6 flex items-start gap-3 rounded-xl border border-teal-500/20 bg-teal-500/5 p-4 backdrop-blur-sm">
                    <FileText size={18} className="mt-0.5 text-teal-400 shrink-0" />
                    <div>
                        <h3 className="text-sm font-bold text-white">Document Verification Guidelines</h3>
                        <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                            Upload clear, valid documents. Rejected documents must be uploaded again after correcting the issue. Ensure all documents are up-to-date to avoid booking delays.
                        </p>
                    </div>
                </div>

                {/* Table Container */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 px-5 py-4 sm:px-6">
                        <div>
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                My Documents
                            </h2>
                            <p className="mt-1 text-xs text-slate-400">Check your document verification status.</p>
                        </div>

                        <select className="appearance-none rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none transition-all focus:border-teal-500/50 focus:bg-white/10">
                            <option className="bg-[#0a0f1c]">All Status</option>
                            <option className="bg-[#0a0f1c]">Verified</option>
                            <option className="bg-[#0a0f1c]">Pending</option>
                            <option className="bg-[#0a0f1c]">Rejected</option>
                        </select>
                    </div>

                    <DataTable
                        columns={columns}
                        data={documents}
                        customStyles={tableStyles}
                        pagination
                        responsive
                        persistTableHead
                        noDataComponent={
                            <div className="py-16 text-center">
                                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800/50 border border-white/5 text-slate-500">
                                    <FileText size={22} />
                                </div>
                                <p className="text-sm font-semibold text-slate-300">No documents found</p>
                                <p className="text-xs text-slate-500 mt-1">Upload a document to get started.</p>
                            </div>
                        }
                    />
                </div>
            </div>
        </div>
    );
};

export default Document_verification;
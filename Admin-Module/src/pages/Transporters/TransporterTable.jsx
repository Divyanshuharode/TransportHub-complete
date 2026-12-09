import DataTable from "react-data-table-component";
import { MdEditNote } from "react-icons/md";
import { Truck, Eye } from "lucide-react";

const tableStyles = {
    table: { style: { backgroundColor: "transparent", overflowX: "hidden" } },
    headRow: { style: { backgroundColor: "#050810", borderBottom: "1px solid rgba(255, 255, 255, 0.05)", minHeight: "48px" } },
    headCells: { style: { color: "#94a3b8", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" } },
    rows: {
        style: { backgroundColor: "transparent", color: "#cbd5e1", fontSize: "13px", minHeight: "62px", borderBottom: "1px solid rgba(255, 255, 255, 0.05)", outline: "none", "&:focus": { outline: "none" } },
        highlightOnHoverStyle: { backgroundColor: "rgba(255, 255, 255, 0.02)", outline: "none" }
    },
    pagination: {
        style: { backgroundColor: "#0a0f1c", color: "#94a3b8", borderTop: "1px solid rgba(255, 255, 255, 0.05)", minHeight: "56px" },
        pageButtonsStyle: { color: "#94a3b8", fill: "#94a3b8", "&:hover:not(:disabled)": { backgroundColor: "rgba(20, 184, 166, 0.1)", color: "#14b8a6" }, "&:focus": { outline: "none" } }
    },
    noData: { style: { backgroundColor: "transparent" } }
};

// 🔥 Props me onProfileStatusChange nahi hai, isliye koi error nahi aayega
export default function TransporterTable({ transporters, onEdit, onView, onStatusChange }) {

    const getProfileBadge = (status) => {
        switch (status) {
            case "APPROVED": return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
            case "REJECTED": return "border-rose-500/30 bg-rose-500/10 text-rose-400";
            default: return "border-amber-500/30 bg-amber-500/10 text-amber-400";
        }
    };

    const columns = [
        {
            name: "ID", selector: row => row.transporter_id, sortable: true, width: "100px",
            cell: (row, index) => <span className="font-mono text-xs font-bold text-slate-500">TRANS - {index + 1}</span>
        },
        {
            name: "Transporter", selector: row => row.transporter_name, sortable: true, grow: 1.5,
            cell: row => (
                <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20"><Truck size={14} /></div>
                    <span className="font-semibold text-white truncate max-w-[120px]">{row.transporter_name}</span>
                </div>
            )
        },
        { name: "Email", selector: row => row.email, grow: 1.5, cell: row => <span className="text-xs text-slate-400 break-all">{row.email}</span> },
        { name: "Phone", selector: row => row.mobile_number, cell: row => <span className="text-xs font-medium text-slate-300">{row.mobile_number || "—"}</span> },
        {
            name: "Status & Profile", width: "220px",
            cell: row => {
                const isActive = row.account_status === "ACTIVE";
                const isBlocked = row.account_status === "BLOCKED";
                const isDisabled = !isActive && !isBlocked;

                return (
                    <div className="flex items-center gap-3">
                        <button
                            disabled={isDisabled} onClick={() => onStatusChange(row, isActive ? "BLOCKED" : "ACTIVE")}
                            className={`relative flex h-6 w-11 shrink-0 items-center rounded-full transition-all duration-300 border ${isActive ? "bg-teal-500/20 border-teal-500/50" : isBlocked ? "bg-rose-500/20 border-rose-500/50" : "bg-slate-800 border-white/10 opacity-50 cursor-not-allowed"}`}
                        >
                            <span className={`absolute h-4 w-4 rounded-full transition-transform duration-300 shadow-sm ${isActive ? "translate-x-[22px] bg-teal-400" : isBlocked ? "translate-x-1 bg-rose-400" : "translate-x-1 bg-slate-500"}`} />
                        </button>
                        <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${getProfileBadge(row.profile_status)}`}>
                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                            {row.profile_status || "INCOMPLETE"}
                        </span>
                    </div>
                );
            }
        },
        { name: "Created At", selector: row => row.created_at, sortable: true, cell: row => <span className="text-xs text-slate-500 whitespace-nowrap">{row.created_at ? new Date(row.created_at).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—"}</span> },
        {
            name: "Action", width: "120px",
            cell: row => (
                <div className="flex items-center gap-2">
                    <button onClick={() => onEdit(row)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 hover:bg-blue-500/10" title="Edit"><MdEditNote size={18} /></button>
                    <button onClick={() => onView(row)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-teal-400 hover:bg-teal-500/10" title="View"><Eye size={15} /></button>
                </div>
            )
        }
    ];

    return (
        <div className="w-full">
            <DataTable
                columns={columns}
                data={transporters}
                customStyles={tableStyles}
                pagination paginationPerPage={5} paginationRowsPerPageOptions={[5, 10, 15, 20, 30]}
                responsive fixedHeader fixedHeaderScrollHeight="calc(100vh - 300px)" persistTableHead
                noDataComponent={<div className="py-16 text-center"><Truck size={22} className="mx-auto mb-3 text-slate-500" /><p className="text-sm font-semibold text-slate-300">No transporters found</p></div>}
            />
        </div>
    );
}
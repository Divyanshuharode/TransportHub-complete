import DataTable from "react-data-table-component";
import { Truck, Eye, CheckCircle, XCircle } from "lucide-react";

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

export default function PendingTransporterTable({ transporters, onView, onProfileStatusChange }) {
    const columns = [
        { name: "ID", selector: (row, index) => `${index + 1}`, sortable: true, width: "100px", cell: (row, index) => <span className="font-mono text-xs font-bold text-slate-500">TRANS - {index + 1}</span> },
        {
            name: "Transporter", selector: row => row.transporter_name, sortable: true, grow: 1.5,
            cell: row => (
                <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20"><Truck size={14} /></div>
                    <span className="font-semibold text-white truncate max-w-[150px]">{row.transporter_name}</span>
                </div>
            )
        },
        { name: "Email", selector: row => row.email, grow: 1.5, cell: row => <span className="text-xs text-slate-400 break-all">{row.email}</span> },
        { name: "Phone", selector: row => row.mobile_number, cell: row => <span className="text-xs font-medium text-slate-300">{row.mobile_number || "—"}</span> },
        { name: "Submitted On", selector: row => row.created_at, sortable: true, cell: row => <span className="text-xs text-slate-500 whitespace-nowrap">{row.created_at ? new Date(row.created_at).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—"}</span> },
        {
            name: "Action (Review)", width: "240px",
            cell: row => (
                <div className="flex items-center gap-2">
                    <button onClick={() => onView(row)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 hover:bg-blue-500/10" title="View Profile"><Eye size={15} /></button>
                    <button onClick={() => onProfileStatusChange(row, "APPROVED")} className="flex h-8 items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 text-[11px] font-bold text-emerald-400 hover:bg-emerald-500/20"><CheckCircle size={13} /> Approve</button>
                    <button onClick={() => onProfileStatusChange(row, "REJECTED")} className="flex h-8 items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 text-[11px] font-bold text-rose-400 hover:bg-rose-500/20"><XCircle size={13} /> Reject</button>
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
                pagination paginationPerPage={5}
                responsive persistTableHead
                noDataComponent={
                    <div className="py-16 text-center">
                        <Truck size={22} className="mx-auto mb-3 text-slate-500" />
                        <p className="text-sm font-semibold text-slate-300">No pending registrations</p>
                    </div>
                }
            />
        </div>
    );
}
import DataTable from "react-data-table-component";
import { Truck, Eye, CheckCircle2, XCircle } from "lucide-react";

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

export default function PendingVehicleTable({ vehicles, onView, onApproveReject }) {
    const columns = [
        {
            name: "Vehicle ID",
            selector: (row, index) => index + 1,
            sortable: true,
            width: "130px",
            cell: (row, index) => <span className="font-mono text-xs font-bold text-teal-400 bg-teal-500/10 px-2 py-1 rounded border border-teal-500/20">VH-{String(index + 1).padStart(3, "0")}</span>
        },
        {
            name: "Vehicle",
            selector: row => row.vehicle_type || "-",
            sortable: true,
            cell: row => (
                <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20"><Truck size={14} /></div>
                    <span className="font-semibold text-white">{row.vehicle_type || "-"}</span>
                </div>
            )
        },
        {
            name: "Registration",
            selector: row => row.vehicle_number || "-",
            sortable: true,
            cell: row => <span className="font-mono text-[11px] font-medium tracking-wider text-slate-300 bg-white/5 px-2 py-1 rounded border border-white/10">{row.vehicle_number || "-"}</span>
        },
        {
            name: "Transporter",
            selector: row => row.transporter_name || row.transporter_id || "-",
            sortable: true,
            cell: row => <span className="text-xs text-slate-400">{row.transporter_name || row.transporter_id || "-"}</span>
        },
        {
            name: "Action (Review)",
            width: "260px",
            cell: row => (
                <div className="flex items-center gap-2">
                    <button onClick={() => onView(row)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 hover:bg-blue-500/10" title="View Vehicle">
                        <Eye size={15} />
                    </button>
                    <button onClick={() => onApproveReject(row.vehicle_id, "APPROVED")} className="flex h-8 items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 text-[11px] font-bold text-emerald-400 hover:bg-emerald-500/20">
                        <CheckCircle2 size={13} /> Approve
                    </button>
                    <button onClick={() => onApproveReject(row.vehicle_id, "REJECTED")} className="flex h-8 items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 text-[11px] font-bold text-rose-400 hover:bg-rose-500/20">
                        <XCircle size={13} /> Reject
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="w-full">
            <DataTable
                columns={columns}
                data={vehicles}
                customStyles={tableStyles}
                pagination
                paginationPerPage={5}
                paginationRowsPerPageOptions={[5, 10, 15, 20, 30]}
                responsive
                persistTableHead
                noDataComponent={
                    <div className="py-16 text-center">
                        <Truck size={22} className="mx-auto mb-3 text-slate-500" />
                        <p className="text-sm font-semibold text-slate-300">No pending vehicles</p>
                    </div>
                }
            />
        </div>
    );
}
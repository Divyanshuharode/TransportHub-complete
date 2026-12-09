import { ArrowRight, Eye, CheckCircle, XCircle, Truck } from "lucide-react";

const getStatusBadge = (status) => {
    switch (status) {
        case "ASSIGNED":
            return "border-amber-500/30 bg-amber-500/10 text-amber-400";
        case "ACCEPTED":
            return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
        case "REJECTED":
            return "border-rose-500/30 bg-rose-500/10 text-rose-400";
        default:
            return "border-slate-500/30 bg-slate-500/10 text-slate-400";
    }
};

const RequestColumns = ({ onView, onUpdate, updatingId }) => [
    {
        name: "Booking ID",
        selector: row => row.booking_number,
        sortable: true,
        cell: row => (
            <span className="rounded border border-teal-500/20 bg-teal-500/10 px-2 py-1 font-mono text-xs font-bold text-teal-400">
                {row.booking_number}
            </span>
        )
    },
    {
        name: "Route",
        selector: row => `${row.pickup_location} ${row.drop_location}`,
        sortable: true,
        minWidth: "230px",
        cell: row => (
            <div className="flex items-center gap-2 text-xs text-slate-300">
                <span>{row.pickup_location}</span>
                <ArrowRight size={13} className="shrink-0 text-teal-400" />
                <span>{row.drop_location}</span>
            </div>
        )
    },
    {
        name: "Trip Date",
        selector: row => row.created_at,
        sortable: true,
        cell: row => (
            <span className="text-xs text-slate-400">
                {row.created_at ? new Date(row.created_at).toLocaleDateString("en-IN") : "-"}
            </span>
        )
    },
    {
        name: "Amount",
        selector: row => Number(row.total_amount),
        sortable: true,
        cell: row => (
            <span className="font-bold text-white">
                ₹{Number(row.total_amount || 0).toLocaleString("en-IN")}
            </span>
        )
    },
    {
        name: "Status",
        selector: row => row.assignment_status,
        cell: row => (
            <span className={`rounded-md border px-2.5 py-1 text-[10px] font-bold tracking-wider ${getStatusBadge(row.assignment_status)}`}>
                {row.assignment_status}
            </span>
        )
    },
    {
        name: "Actions",
        width: "145px",
        cell: row => (
            <div className="flex items-center gap-2">
                <button
                    onClick={() => onView(row)}
                    title="View Details"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 hover:bg-blue-500/10"
                >
                    <Eye size={15} />
                </button>

                {row.assignment_status === "ASSIGNED" && (
                    <>
                        <button
                            onClick={() => onUpdate(row, "ACCEPTED")}
                            disabled={updatingId === row.assignment_id}
                            title="Accept Request"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-emerald-400 hover:bg-emerald-500/10 disabled:opacity-40"
                        >
                            <CheckCircle size={15} />
                        </button>

                        <button
                            onClick={() => onUpdate(row, "REJECTED")}
                            disabled={updatingId === row.assignment_id}
                            title="Reject Request"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-rose-400 hover:bg-rose-500/10 disabled:opacity-40"
                        >
                            <XCircle size={15} />
                        </button>
                    </>
                )}
            </div>
        )
    }
];

export default RequestColumns;
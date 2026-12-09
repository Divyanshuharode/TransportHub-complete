
import { Truck } from "lucide-react";

const getStatusBadge = (status) => {
    switch (status) {
        case "PENDING":
            return "border-amber-500/30 bg-amber-500/10 text-amber-400";
        case "ASSIGNED":
            return "border-blue-500/30 bg-blue-500/10 text-blue-400";
        case "ACCEPTED":
            return "border-teal-500/30 bg-teal-500/10 text-teal-400";
        case "IN_TRANSIT":
            return "border-indigo-500/30 bg-indigo-500/10 text-indigo-400";
        case "DELIVERED":
            return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
        case "CANCELLED":
            return "border-rose-500/30 bg-rose-500/10 text-rose-400";
        default:
            return "border-slate-500/30 bg-slate-500/10 text-slate-400";
    }
};

const bookingColumns = (onView) => [
    {
        name: "Booking ID",
        selector: (row) => row.booking_number,
        sortable: true,
        cell: (row, index) => (
            <span className="font-mono text-xs font-bold text-teal-400 bg-teal-500/10 px-2 py-1 rounded border border-teal-500/20">
                {`booking  ${index + 1}`}
            </span>
        )
    },
    {
        name: "Customer",
        selector: row => row.customer_name,
        sortable: true,
        cell: row => (
            <span className="font-semibold text-white">
                {row.customer_name || "-"}
            </span>
        )
    },
    {
        name: "Transporter",
        selector: row => row.transporter_name || "-",
        sortable: true,
        cell: row => (
            <span className="text-xs text-slate-400">
                {row.transporter_name || "-"}
            </span>
        )
    },
    {
        name: "Route",
        selector: row => `${row.pickup_location || "-"} → ${row.drop_location || "-"}`,
        cell: row => {
            // 🔥 String ko comma se split karke sirf city nikal rahe hain
            const pickupCity = row.pickup_location ? row.pickup_location.split(',')[0].trim() : "-";
            const dropCity = row.drop_location ? row.drop_location.split(',')[0].trim() : "-";

            return (
                <div className="flex items-center gap-2 text-xs text-slate-300 whitespace-nowrap">
                    <span className="font-medium" title={row.pickup_location}>{pickupCity}</span>
                    <span className="text-slate-600">→</span>
                    <span className="font-medium" title={row.drop_location}>{dropCity}</span>
                </div>
            );
        }
    },
    {
        name: "Vehicle",
        selector: row => row.vehicle_number || "-",
        cell: row => (
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <Truck size={12} className="text-slate-500" />
                {row.vehicle_number || "-"}
            </span>
        )
    },
    {
        name: "Date",
        selector: row => row.created_at,
        sortable: true,
        cell: row => (
            <span className="text-xs text-slate-500">
                {row.assignment_date ? new Date(row.assignment_date).toLocaleDateString("en-IN") : "-"}
            </span>
        )
    },
    {
        name: "Status",
        selector: row => row.assignment_status,
        width: "150px", // Width diya taaki text properly fit ho
        cell: row => (
            <span className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${getStatusBadge(row.assignment_status || row.status)}`}>
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {row.assignment_status || "PENDING"}
            </span>
        )
    },
    {
        name: "Action",
        cell: row => (
            <button
                onClick={() => onView(row)}
                className="flex h-8 px-3 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 text-xs font-semibold transition-all hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300"
            >
                View
            </button>
        )
    }
];

export default bookingColumns;

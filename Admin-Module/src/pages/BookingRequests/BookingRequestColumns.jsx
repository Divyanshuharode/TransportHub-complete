
import { MapPin, UserRound, CalendarDays } from "lucide-react";

const bookingRequestColumns = (onAssign) => [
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
        name: "Customer",
        selector: row => row.customer_name,
        sortable: true,
        cell: row => (
            <div>
                <p className="flex items-center gap-1.5 text-sm font-semibold text-white">
                    <UserRound size={13} className="text-slate-500" />
                    {row.customer_name || "-"}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                    {row.mobile_number || "-"}
                </p>
            </div>
        )
    },
    {
        name: "Pickup",
        selector: row => row.pickup_location,
        sortable: true,
        cell: row => (
            <div className="flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin size={13} className="text-teal-400" />
                {row.pickup_location || "-"}
            </div>
        )
    },
    {
        name: "Drop",
        selector: row => row.drop_location,
        sortable: true,
        cell: row => (
            <div className="flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin size={13} className="text-rose-400" />
                {row.drop_location || "-"}
            </div>
        )
    },
    {
        name: "Amount",
        selector: row => Number(row.total_amount || 0),
        sortable: true,
        cell: row => (
            <span className="text-sm font-semibold text-white">
                ₹{Number(row.total_amount || 0).toLocaleString("en-IN")}
            </span>
        )
    },
    {
        name: "Date",
        selector: row => row.created_at,
        sortable: true,
        cell: row => (
            <span className="flex items-center gap-1.5 text-xs text-slate-400">
                <CalendarDays size={13} />
                {row.created_at
                    ? new Date(row.created_at).toLocaleDateString("en-IN")
                    : "-"}
            </span>
        )
    },
    {
        name: "Status",
        selector: row => row.status,
        cell: row => (
            <span className={`rounded-md border px-2.5 py-1 text-[10px] font-bold ${row.status === "PENDING"
                    ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                    : "border-blue-500/30 bg-blue-500/10 text-blue-400"
                }`}>
                {row.status}
            </span>
        )
    },
    {
        name: "Action",
        cell: row => (
            <button
                onClick={() => onAssign(row)}
                className="rounded-lg border border-teal-500/30 bg-teal-500/10 px-3 py-2 text-xs font-semibold text-teal-400 transition hover:bg-teal-500/20"
            >
                Assign
            </button>
        )
    }
];

export default bookingRequestColumns;

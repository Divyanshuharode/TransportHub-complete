
import { Eye } from "lucide-react";

const BookingColumns = (onView) => {
    const getStatusStyle = (status) => {
        const styles = {
            ACCEPTED: "bg-blue-500/10 text-blue-400",
            IN_TRANSIT: "bg-yellow-500/10 text-yellow-400",
            DELIVERED: "bg-green-500/10 text-green-400",
            CANCELLED: "bg-red-500/10 text-red-400"
        };

        return styles[status] || "bg-gray-500/10 text-gray-400";
    };

    return [
        {
            name: "Booking ID",
            selector: row => row.booking_number || "-",
            sortable: true,
            minWidth: "150px"
        },
        {
            name: "Pickup Location",
            selector: row => row.pickup_location || "-",
            sortable: true,
            wrap: true,
            minWidth: "170px"
        },
        {
            name: "Drop Location",
            selector: row => row.drop_location || "-",
            sortable: true,
            wrap: true,
            minWidth: "170px"
        },
        {
            name: "Vehicle",
            selector: row => row.vehicle_number || "-",
            minWidth: "130px"
        },
        {
            name: "Driver",
            selector: row => row.driver_name || "-",
            minWidth: "130px"
        },
        {
            name: "Amount",
            selector: row => `₹${row.total_amount || "0.00"}`,
            sortable: true
        },
        {
            name: "Date",
            selector: row => row.created_at
                ? new Date(row.created_at).toLocaleDateString("en-IN")
                : "-",
            sortable: true
        },
        {
            name: "Status",
            cell: row => (
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(row.booking_status)}`}>
                    {(row.booking_status || "UNKNOWN").replaceAll("_", " ")}
                </span>
            ),
            sortable: true
        },
        {
            name: "Action",
            cell: row => (
                <button
                    onClick={() => onView(row)}
                    className="flex items-center gap-1.5 rounded-lg border border-teal-500/20 bg-teal-500/10 px-3 py-2 text-xs font-semibold text-teal-400 transition hover:bg-teal-500/20"
                >
                    <Eye size={14} />
                    View
                </button>
            ),
            ignoreRowClick: true,
            button: true,
            minWidth: "100px"
        }
    ];
};

export default BookingColumns;

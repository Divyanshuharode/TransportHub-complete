
import DataTable from "react-data-table-component";
import bookingRequestColumns from "./BookingRequestColumns";

const customStyles = {
    table: {
        style: {
            backgroundColor: "transparent"
        }
    },
    headRow: {
        style: {
            backgroundColor: "#0d1424",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            minHeight: "48px"
        }
    },
    headCells: {
        style: {
            color: "#64748b",
            fontSize: "11px",
            fontWeight: "700",
            textTransform: "uppercase",
            letterSpacing: "0.08em"
        }
    },
    rows: {
        style: {
            backgroundColor: "transparent",
            color: "#cbd5e1",
            minHeight: "65px",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            "&:hover": {
                backgroundColor: "rgba(255,255,255,0.03)"
            }
        }
    },
    cells: {
        style: {
            padding: "12px"
        }
    },
    pagination: {
        style: {
            backgroundColor: "transparent",
            color: "#94a3b8",
            borderTop: "1px solid rgba(255,255,255,0.08)"
        }
    }
};

function BookingRequestTable({ bookings = [], onAssign }) {
    return (
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a1020]">
            <DataTable
                columns={bookingRequestColumns(onAssign)}
                data={bookings}
                customStyles={customStyles}
                pagination
                highlightOnHover
                responsive
                noDataComponent={
                    <div className="py-12 text-center text-sm text-slate-500">
                        No booking requests available
                    </div>
                }
            />
        </div>
    );
}

export default BookingRequestTable;

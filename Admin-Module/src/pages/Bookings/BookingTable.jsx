
import DataTable from "react-data-table-component";
import bookingColumns from "./BookingColumns";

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

function BookingTable({ bookings = [], onView }) {
    return (
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a1020]">
            <DataTable
                columns={bookingColumns(onView)}
                data={bookings}
                customStyles={customStyles}
                pagination
                paginationPerPage={5}
                paginationRowsPerPageOptions={[5, 10, 15, 20, 30]}
                highlightOnHover
                responsive
                noDataComponent={
                    <div className="py-10 text-sm text-slate-500">
                        No bookings found
                    </div>
                }
            />
        </div>
    );
}

export default BookingTable;


import DataTable from "react-data-table-component";
import { RefreshCw, ClipboardList } from "lucide-react";
import BookingColumns from "./BookingColumns";

const BookingTable = ({ bookings = [], loading, onRefresh, onView }) => {
    const columns = BookingColumns(onView);

    const customStyles = {
        table: {
            style: {
                backgroundColor: "transparent",
                overflowX: "hidden"
            }
        },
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
                outline: "none",
                "&:focus": { outline: "none" }
            },
            highlightOnHoverStyle: {
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                outline: "none"
            }
        },
        pagination: {
            style: {
                backgroundColor: "#0a0f1c",
                color: "#94a3b8",
                borderTop: "1px solid rgba(255, 255, 255, 0.05)",
                minHeight: "56px"
            },
            pageButtonsStyle: {
                color: "#94a3b8",
                fill: "#94a3b8",
                "&:hover:not(:disabled)": {
                    backgroundColor: "rgba(20, 184, 166, 0.1)",
                    color: "#14b8a6"
                },
                "&:focus": { outline: "none" }
            }
        },
        noData: {
            style: {
                backgroundColor: "transparent",
                color: "#64748b"
            }
        }
    };

    return (
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">

            <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
                <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <ClipboardList size={16} className="text-teal-400" />
                    <span className="font-semibold text-white">Booking List</span>
                </div>

                <button
                    onClick={onRefresh}
                    disabled={loading}
                    className="group flex items-center gap-2 rounded-xl bg-teal-500 px-4 py-2 text-xs font-bold text-[#070a13] shadow-[0_0_15px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 disabled:opacity-50"
                >
                    <RefreshCw
                        size={14}
                        className={`transition-transform ${loading ? "animate-spin" : "group-hover:rotate-180"}`}
                    />
                    Refresh
                </button>
            </div>

            <DataTable
                columns={columns}
                data={bookings}
                customStyles={customStyles}
                progressPending={loading}
                pagination
                paginationPerPage={5}
                paginationRowsPerPageOptions={[5, 10, 15, 20]}
                responsive
                persistTableHead
                noDataComponent={
                    <div className="py-16 text-center">
                        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800/50 border border-white/5 text-slate-500">
                            <ClipboardList size={22} />
                        </div>
                        <p className="text-sm font-semibold text-slate-300">
                            No bookings found
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            Bookings will appear here once a booking is accepted.
                        </p>
                    </div>
                }
            />
        </div>
    );
};

export default BookingTable;

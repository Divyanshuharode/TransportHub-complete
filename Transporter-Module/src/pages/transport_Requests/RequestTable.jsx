import DataTable from "react-data-table-component";
import { FileText } from "lucide-react";
import RequestColumns from "./RequestColumns";

const tableStyles = {
    table: { style: { backgroundColor: "transparent" } },
    headRow: {
        style: {
            backgroundColor: "#050810",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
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
            borderBottom: "1px solid rgba(255,255,255,0.05)"
        },
        highlightOnHoverStyle: {
            backgroundColor: "rgba(255,255,255,0.02)"
        }
    },
    pagination: {
        style: {
            backgroundColor: "transparent",
            color: "#94a3b8",
            borderTop: "1px solid rgba(255,255,255,0.05)"
        },
        pageButtonsStyle: {
            color: "#94a3b8",
            fill: "#94a3b8"
        }
    },
    noData: { style: { backgroundColor: "transparent" } }
};

const RequestTable = ({
    requests,
    loading,
    filter,
    setFilter,
    onView,
    onUpdate,
    updatingId
}) => {
    const columns = RequestColumns({ onView, onUpdate, updatingId });

    return (
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 px-5 py-4 sm:px-6">
                <div>
                    <h2 className="text-lg font-bold text-white">All Requests</h2>
                    <p className="mt-1 text-xs text-slate-400">
                        Review customer booking requests.
                    </p>
                </div>

                <select
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                    className="rounded-lg border border-white/10 bg-[#0a0f1c] px-3 py-2 text-sm text-white outline-none focus:border-teal-500/50"
                >
                    <option value="ALL">All Status</option>
                    <option value="ASSIGNED">Pending</option>
                    <option value="ACCEPTED">Accepted</option>
                    <option value="REJECTED">Rejected</option>
                </select>
            </div>

            <DataTable
                columns={columns}
                data={requests}
                customStyles={tableStyles}
                pagination
                progressPending={loading}
                responsive
                persistTableHead
                noDataComponent={
                    <div className="py-16 text-center">
                        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/5 bg-slate-800/50 text-slate-500">
                            <FileText size={22} />
                        </div>
                        <p className="text-sm font-semibold text-slate-300">No requests found</p>
                        <p className="mt-1 text-xs text-slate-500">
                            New transport requests will appear here.
                        </p>
                    </div>
                }
            />
        </div>
    );
};

export default RequestTable;
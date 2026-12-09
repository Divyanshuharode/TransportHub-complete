import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { Users, CheckCircle, Clock, Plus, Eye, Edit, Trash2, Phone, ShieldAlert, Truck } from "lucide-react";
import transporterStore from "../../store/transporter.store";
import { addDriverApi, getDriversApi, updateDriverApi, deleteDriverApi } from "../../services/driver.service";
import AddDriverModal from "./AddDriverModal";
import UpdateDriverModal from "./UpdateDriverModal";
import ViewDriverModal from "./ViewDriverModal";

// 🔥 Dark Theme Table Styles (Consistent with Vehicles page)
const tableStyles = {
    table: {
        style: {
            backgroundColor: "transparent"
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
            // ✅ Force dark hover on row itself
            "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                cursor: "pointer"
            }
        },
        // ✅ This is the official prop for hover
        highlightOnHoverStyle: {
            backgroundColor: "rgba(255, 255, 255, 0.02)",
            transition: "background-color 0.2s ease",
            borderBottomColor: "rgba(255, 255, 255, 0.05)"
        },
        // ✅ Ensures striped rows (if enabled) don't go white
        stripedStyle: {
            backgroundColor: "transparent",
            color: "#cbd5e1"
        }
    },
    pagination: {
        style: {
            backgroundColor: "transparent",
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
            "&:focus": { outline: "none" },
        },
    },
    noData: {
        style: {
            backgroundColor: "transparent"
        }
    },
};

// Status Badge Helper (Color-coded for dark theme)
const getStatusBadge = (status) => {
    switch (status) {
        case "Available":
            return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.15)]";
        case "On Trip":
            return "border-amber-500/30 bg-amber-500/10 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)]";
        case "Inactive":
            return "border-rose-500/30 bg-rose-500/10 text-rose-400 shadow-[0_0_10px_rgba(239,68,68,0.15)]";
        default:
            return "border-slate-500/30 bg-slate-500/10 text-slate-400";
    }
};

export default function Drivers() {
    const transporter = transporterStore(state => state.transporter);
    const transporter_id = transporter?.[0]?.transporter_id;

    const [driversList, setDriversList] = useState([]);
    const [openAddModal, setOpenAddModal] = useState(false);
    const [openUpdateModal, setOpenUpdateModal] = useState(false);
    const [openViewModal, setOpenViewModal] = useState(false);
    const [selectedDriver, setSelectedDriver] = useState(null);

    const getDrivers = async () => {
        try {
            const res = await getDriversApi({ transporter_id });
            setDriversList(res.data.data || []);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (transporter_id) getDrivers();
    }, [transporter_id]);

    const handleAddDriver = async (formData) => {
        try {
            const res = await addDriverApi({ ...formData, transporter_id });
            if (res.data.success) {
                setOpenAddModal(false);
                getDrivers();
                return true;
            }
            return false;
        } catch (error) {
            alert(error.response?.data?.message || "Driver add failed");
            return false;
        }
    };

    const handleUpdateDriver = async (formData) => {
        try {
            const res = await updateDriverApi(selectedDriver.driver_id, { ...formData, transporter_id });
            if (res.data.success) {
                setOpenUpdateModal(false);
                setSelectedDriver(null);
                getDrivers();
                return true;
            }
            return false;
        } catch (error) {
            alert(error.response?.data?.message || "Driver update failed");
            return false;
        }
    };

    const handleDeleteDriver = async (driver_id) => {
        if (!window.confirm("Are you sure you want to delete this driver?")) return;

        try {
            const res = await deleteDriverApi(driver_id, { transporter_id });
            if (res.data.success) getDrivers();
        } catch (error) {
            alert(error.response?.data?.message || "Driver delete failed");
        }
    };

    const columns = [
        {
            name: "ID",
            selector: (row, index) => index + 1,
            sortable: true,
            width: "80px",
            cell: (row, index) => (
                <span className="font-mono text-xs font-bold text-slate-500">
                    #{String(index + 1).padStart(2, "0")}
                </span>
            )
        },
        {
            name: "Driver Name",
            selector: row => row.driver_name,
            sortable: true,
            grow: 2,
            cell: row => (
                <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-500/10 text-teal-400 font-bold border border-teal-500/20">
                        {row.driver_name?.charAt(0)?.toUpperCase()}
                    </div>
                    <span className="font-semibold text-white">{row.driver_name}</span>
                </div>
            )
        },
        {
            name: "Phone",
            selector: row => row.mobile_number,
            sortable: true,
            cell: row => (
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Phone size={12} className="text-slate-500" />
                    {row.mobile_number}
                </span>
            )
        },
        {
            name: "Status",
            selector: row => row.status,
            cell: row => (
                <span className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${getStatusBadge(row.status)}`}>
                    <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
                    </span>
                    {row.status}
                </span>
            ),
        },
        {
            name: "Actions",
            width: "150px",
            cell: row => (
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => { setSelectedDriver(row); setOpenViewModal(true); }}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 transition-all hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300"
                        title="View"
                    >
                        <Eye size={15} />
                    </button>
                    <button
                        onClick={() => { setSelectedDriver(row); setOpenUpdateModal(true); }}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-amber-400 transition-all hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-300"
                        title="Edit"
                    >
                        <Edit size={15} />
                    </button>
                    <button
                        onClick={() => handleDeleteDriver(row.driver_id)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-rose-400 transition-all hover:border-rose-500/50 hover:bg-rose-500/10 hover:text-rose-300"
                        title="Delete"
                    >
                        <Trash2 size={15} />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <div className="relative min-h-full bg-[#070a13] p-4 sm:p-6 lg:p-8 overflow-hidden">

            {/* Background Ambient Glow */}
            <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-teal-500/5 blur-[120px] rounded-full" />

            <div className="relative z-10">

                {/* Header */}
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
                            <Users size={24} className="text-teal-400" />
                            Drivers
                        </h1>
                        <p className="mt-1 text-sm text-slate-400">Manage your drivers here</p>
                    </div>
                    <button
                        onClick={() => setOpenAddModal(true)}
                        className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 hover:shadow-[0_0_30px_rgba(20,184,166,0.5)]"
                    >
                        <Plus size={18} strokeWidth={3} className="transition-transform group-hover:rotate-90" />
                        Add Driver
                    </button>
                </div>

                {/* Stat Cards */}
                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {/* Total */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-slate-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Total Drivers</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{driversList.length}</h2>
                            </div>
                            <div className="rounded-xl border border-slate-500/20 bg-slate-500/10 p-3 text-slate-300">
                                <Users size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-slate-500/10 blur-2xl" />
                    </div>

                    {/* Available */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-emerald-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Available Drivers</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">
                                    {driversList.filter(driver => driver.status === "Available").length}
                                </h2>
                            </div>
                            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-400">
                                <CheckCircle size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-emerald-500/10 blur-2xl" />
                    </div>

                    {/* On Trip */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-amber-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">On Trip</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">
                                    {driversList.filter(driver => driver.status === "On Trip").length}
                                </h2>
                            </div>
                            <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-amber-400">
                                <Clock size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-amber-500/10 blur-2xl" />
                    </div>
                </div>

                {/* Table Container */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">
                    <div className="border-b border-white/5 px-5 py-4 sm:px-6">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                            Driver List
                        </h2>
                        <p className="mt-1 text-xs text-slate-400">{driversList.length} drivers registered</p>
                    </div>

                    <DataTable
                        columns={columns}
                        data={driversList}
                        customStyles={tableStyles}
                        pagination
                        // highlightOnHover
                        responsive
                        persistTableHead
                        noDataComponent={
                            <div className="py-16 text-center">
                                <div className="mx-auto mb-3 flex h-12  w-12 items-center justify-center rounded-xl bg-slate-800/50 border border-white/5 text-slate-500">
                                    <ShieldAlert size={22} />
                                </div>
                                <p className="text-sm font-semibold text-slate-300">No drivers found</p>
                                <p className="text-xs text-slate-500 mt-1">Click "Add Driver" to get started.</p>
                            </div>
                        }
                    />
                </div>

                {/* Modals */}
                <AddDriverModal open={openAddModal} setOpen={setOpenAddModal} onSave={handleAddDriver} />
                <UpdateDriverModal open={openUpdateModal} setOpen={setOpenUpdateModal} driver={selectedDriver} onSave={handleUpdateDriver} />
                <ViewDriverModal open={openViewModal} setOpen={setOpenViewModal} driver={selectedDriver} />
            </div>
        </div>
    );
}
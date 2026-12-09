import { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import Swal from "sweetalert2";
import { Plus, Edit, Eye, Truck, Car, ChevronDown } from "lucide-react";
import { getVehiclesApi, addVehiclesApi, updateVehicleApi, updateTransporterVehicleStatusApi } from "../../services/vehicles.service";
import VehicleCards from "./Vehicles.cards";
import VehicleDetailsModal from "./Vehicles.viewModel";
import VehicleAddModal from "./Vehicles.addModel";
import VehicleUpdateModal from "./Vehicles.updateModel";

// 🔥 Reusable Swal Toast Config
const showToast = (icon, title) => {
    Swal.fire({
        toast: true,
        position: "top-end",
        icon: icon,
        title: title,
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        background: "#0a0f1c",
        color: "#fff",
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    });
};

// TABLE STYLES
const tableStyles = {
    table: { style: { backgroundColor: "transparent" } },
    headRow: { style: { backgroundColor: "#050810", borderBottom: "1px solid rgba(255, 255, 255, 0.05)", minHeight: "48px" } },
    headCells: { style: { color: "#94a3b8", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" } },
    rows: { style: { backgroundColor: "transparent", color: "#cbd5e1", fontSize: "13px", minHeight: "62px", borderBottom: "1px solid rgba(255, 255, 255, 0.05)" }, highlightOnHoverStyle: { backgroundColor: "rgba(255, 255, 255, 0.02)" } },
    pagination: { style: { backgroundColor: "transparent", color: "#94a3b8", borderTop: "1px solid rgba(255, 255, 255, 0.05)", minHeight: "56px" }, pageButtonsStyle: { color: "#94a3b8", fill: "#94a3b8", "&:hover:not(:disabled)": { backgroundColor: "rgba(20, 184, 166, 0.1)", color: "#14b8a6" }, "&:focus": { outline: "none" } } },
    noData: { style: { backgroundColor: "transparent" } },
};

// STATUS BADGE
const getStatusBadge = (status) => {
    switch (status?.toUpperCase()) {
        case "AVAILABLE": return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
        case "ON_TRIP": return "border-blue-500/30 bg-blue-500/10 text-blue-400";
        case "MAINTENANCE": return "border-amber-500/30 bg-amber-500/10 text-amber-400";
        case "INACTIVE": return "border-slate-500/30 bg-slate-500/10 text-slate-400";
        default: return "border-slate-500/30 bg-slate-500/10 text-slate-400";
    }
};

// APPROVAL BADGE
const getApprovalBadge = (status) => {
    switch (status?.toUpperCase()) {
        case "APPROVED": return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
        case "REJECTED": return "border-red-500/30 bg-red-500/10 text-red-400";
        default: return "border-amber-500/30 bg-amber-500/10 text-amber-400";
    }
};

const Vehicles = () => {
    const [vehicless, setVehicles] = useState([]);
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [open, setOpen] = useState(false);
    const [updateOpen, setUpdateOpen] = useState(false);

    const [vehicle_id, setvehicle_id] = useState("");
    const [vehicle_number, setvehicle_number] = useState("");
    const [vehicle_type, setvehicle_type] = useState("");
    const [capacity, setcapacity] = useState("");
    const [driver_id, setdriver_id] = useState("");

    const getVehicleInfo = async () => {
        try {
            const res = await getVehiclesApi();
            setVehicles(res.data.data);
        } catch (error) {
            console.log("Vehicles fetch failed:", error);
            showToast("error", "Failed to load vehicles");
        }
    };

    useEffect(() => {
        getVehicleInfo();
    }, []);

    // UPDATE VEHICLE STATUS (With Confirmation)
    const updateVehicleStatus = async (vehicle_id, status) => {
        try {
            const result = await Swal.fire({
                title: "Change Vehicle Status?",
                text: `Are you sure you want to change status to ${status}?`,
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Yes, proceed",
                cancelButtonText: "Cancel",
                background: "#0a0f1c",
                color: "#fff",
                confirmButtonColor: "#14b8a6",
                cancelButtonColor: "#334155",
                customClass: { popup: 'border border-white/10 rounded-2xl shadow-2xl' }
            });

            if (!result.isConfirmed) return;

            const res = await updateTransporterVehicleStatusApi(vehicle_id, status);
            if (res.data.success) {
                showToast("success", `Vehicle status updated to ${status}`);
                getVehicleInfo();
            }
        } catch (error) {
            console.log("Vehicle status update failed:", error);
            showToast("error", error.response?.data?.message || "Status update failed");
        }
    };

    const addVehicle = async () => {
        try {
            if (!vehicle_number || !vehicle_type || !capacity) return showToast("warning", "Please fill all fields");

            const data = { vehicle_number, vehicle_type, capacity };
            const res = await addVehiclesApi(data);

            if (res.data.success) {
                showToast("success", "Vehicle added successfully");
                setOpen(false);
                setvehicle_number("");
                setvehicle_type("");
                setcapacity("");
                getVehicleInfo();
            }
        } catch (error) {
            console.log("Vehicle add failed:", error);
            showToast("error", error.response?.data?.message || "Vehicle add failed");
        }
    };

    const editVehicle = (vehicle) => {
        setvehicle_id(vehicle.vehicle_id);
        setvehicle_number(vehicle.vehicle_number);
        setvehicle_type(vehicle.vehicle_type);
        setcapacity(vehicle.capacity);
        setdriver_id(vehicle.driver_id || "");
        setUpdateOpen(true);
    };

    const updateVehicle = async () => {
        try {
            const data = { vehicle_number, vehicle_type, capacity, driver_id: driver_id || null };
            const res = await updateVehicleApi(vehicle_id, data);

            if (res.data.success) {
                showToast("success", "Vehicle updated successfully");
                setUpdateOpen(false);
                setvehicle_id("");
                setvehicle_number("");
                setvehicle_type("");
                setcapacity("");
                setdriver_id("");
                getVehicleInfo();
            }
        } catch (error) {
            console.log("Vehicle update failed:", error);
            showToast("error", error.response?.data?.message || "Vehicle update failed");
        }
    };

    // TABLE COLUMNS
    const columns = [
        {
            name: "ID",
            selector: (row, index) => index + 1,
            sortable: true,
            width: "80px",
            cell: (row, index) => <span className="font-mono text-xs font-bold text-slate-500">#{String(index + 1).padStart(2, "0")}</span>
        },
        {
            name: "Vehicle Number",
            selector: row => row.vehicle_number,
            sortable: true,
            cell: row => <span className="font-mono text-xs font-bold text-teal-400 bg-teal-500/10 px-2 py-1 rounded border border-teal-500/20">{row.vehicle_number}</span>
        },
        {
            name: "Type",
            selector: row => row.vehicle_type,
            sortable: true,
            cell: row => <span className="inline-flex items-center gap-1.5 text-xs text-slate-300"><Car size={12} className="text-slate-500" />{row.vehicle_type}</span>
        },
        {
            name: "Capacity",
            selector: row => row.capacity,
            sortable: true,
            cell: row => <span className="text-xs font-medium text-slate-400">{row.capacity}</span>
        },
        {
            name: "Status",
            selector: row => row.status,
            width: "180px",
            cell: row => (
                <div className="relative w-full">
                    <select
                        value={row.status}
                        disabled={row.approval_status !== "APPROVED" || row.status === "ON_TRIP"}
                        onChange={e => updateVehicleStatus(row.vehicle_id, e.target.value)}
                        className={`w-full appearance-none rounded-md border py-1.5 pl-2.5 pr-8 text-[10px] font-bold uppercase tracking-wider outline-none ${getStatusBadge(row.status)} bg-[#0a0f1c] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer`}
                    >
                        <option value="AVAILABLE" className="bg-[#0a0f1c] text-white">AVAILABLE</option>
                        <option value="MAINTENANCE" className="bg-[#0a0f1c] text-white">MAINTENANCE</option>
                        <option value="INACTIVE" className="bg-[#0a0f1c] text-white">INACTIVE</option>
                        {row.status === "ON_TRIP" && (
                            <option value="ON_TRIP" className="bg-[#0a0f1c] text-white">ON TRIP</option>
                        )}
                    </select>

                    {/* Custom Arrow Icon */}
                    <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2">
                        <ChevronDown size={12} className={`
                            ${row.status === "AVAILABLE" ? "text-emerald-400" : ""}
                            ${row.status === "MAINTENANCE" ? "text-amber-400" : ""}
                            ${row.status === "ON_TRIP" ? "text-blue-400" : ""}
                            ${row.status === "INACTIVE" ? "text-slate-400" : ""}
                            ${row.approval_status !== "APPROVED" || row.status === "ON_TRIP" ? "opacity-50" : ""}
                        `} />
                    </div>
                </div>
            )
        },
        {
            name: "Approval",
            selector: row => row.approval_status,
            cell: row => <span className={`rounded-md border px-2.5 py-1.5 text-[10px] font-bold uppercase ${getApprovalBadge(row.approval_status)}`}>{row.approval_status || "PENDING"}</span>
        },
        {
            name: "Actions",
            width: "120px",
            cell: row => (
                <div className="flex items-center gap-2">
                    <button onClick={() => setSelectedVehicle(row)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-all hover:border-teal-500/50 hover:bg-teal-500/10 hover:text-teal-400" title="View Details">
                        <Eye size={15} />
                    </button>
                    <button onClick={() => editVehicle(row)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 transition-all hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300" title="Edit">
                        <Edit size={15} />
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="relative min-h-full bg-[#070a13] p-4 sm:p-6 lg:p-8 overflow-hidden">
            <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-teal-500/5 blur-[120px] rounded-full" />

            <div className="relative z-10">
                {/* HEADER */}
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2"><Truck size={24} className="text-teal-400" />My Vehicles</h1>
                        <p className="mt-1 text-sm text-slate-400">Manage your fleet and track vehicle availability.</p>
                    </div>
                    <button onClick={() => setOpen(true)} className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 hover:shadow-[0_0_30px_rgba(20,184,166,0.5)]">
                        <Plus size={18} strokeWidth={3} className="transition-transform group-hover:rotate-90" />Add Vehicle
                    </button>
                </div>

                {/* CARDS */}
                <div className="mb-6"><VehicleCards /></div>

                {/* VEHICLE TABLE */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">
                    <div className="border-b border-white/5 px-5 py-4 sm:px-6">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">Vehicle List</h2>
                        <p className="mt-1 text-xs text-slate-400">View your registered vehicles and their current status.</p>
                    </div>

                    <DataTable
                        columns={columns}
                        data={vehicless}
                        customStyles={tableStyles}
                        pagination
                        paginationPerPage={5}
                        paginationRowsPerPageOptions={[5, 10, 15, 20, 30]}
                        responsive
                        persistTableHead
                        noDataComponent={
                            <div className="py-16 text-center">
                                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800/50 border border-white/5 text-slate-500"><Truck size={22} /></div>
                                <p className="text-sm font-semibold text-slate-300">No vehicles found</p>
                                <p className="text-xs text-slate-500 mt-1">Click "Add Vehicle" to register your first vehicle.</p>
                            </div>
                        }
                    />
                </div>

                {/* MODALS */}
                <VehicleAddModal
                    open={open}
                    setOpen={setOpen}
                    vehicle_number={vehicle_number}
                    setvehicle_number={setvehicle_number}
                    vehicle_type={vehicle_type}
                    setvehicle_type={setvehicle_type}
                    capacity={capacity}
                    setcapacity={setcapacity}
                    addVehicle={addVehicle}
                />

                <VehicleUpdateModal
                    open={updateOpen}
                    setOpen={setUpdateOpen}
                    vehicle_number={vehicle_number}
                    setvehicle_number={setvehicle_number}
                    vehicle_type={vehicle_type}
                    setvehicle_type={setvehicle_type}
                    capacity={capacity}
                    setcapacity={setcapacity}
                    driver_id={driver_id}
                    setdriver_id={setdriver_id}
                    updateVehicle={updateVehicle}
                />

                <VehicleDetailsModal vehicle={selectedVehicle} onClose={() => setSelectedVehicle(null)} />
            </div>
        </div>
    );
};

export default Vehicles;
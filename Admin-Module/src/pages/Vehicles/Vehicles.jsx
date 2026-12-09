import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import Swal from "sweetalert2";
import {
    Truck, CheckCircle2, MapPin, Wrench, Plus, Eye, Edit, Car, Clock
} from "lucide-react";

import {
    getVehiclesApi, addVehicleApi, updateVehicleApi,
    updateVehicleStatusApi, updateVehicleApprovalApi
} from "../../services/vehicle.service";

import PendingVehicleTable from "./PendingVehicleTable";
import AddVehicleModal from "./AddVehicleModal";
import VehicleViewModal from "./VehicleViewModal";
import VehicleUpdateModal from "./VehicleUpdateModal";

const showToast = (icon, title) => {
    Swal.fire({
        toast: true, position: "top-end", icon, title,
        showConfirmButton: false, timer: 3000, background: "#0a0f1c", color: "#fff"
    });
};

const tableStyles = {
    table: { style: { backgroundColor: "transparent" } },
    headRow: { style: { backgroundColor: "#050810", borderBottom: "1px solid rgba(255, 255, 255, 0.05)", minHeight: "48px" } },
    headCells: { style: { color: "#94a3b8", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" } },
    rows: {
        style: { backgroundColor: "transparent", color: "#cbd5e1", fontSize: "13px", minHeight: "62px", borderBottom: "1px solid rgba(255, 255, 255, 0.05)", outline: "none", "&:focus": { outline: "none" } },
        highlightOnHoverStyle: { backgroundColor: "rgba(255, 255, 255, 0.02)", outline: "none" }
    },
    pagination: {
        style: { backgroundColor: "transparent", color: "#94a3b8", borderTop: "1px solid rgba(255, 255, 255, 0.05)", minHeight: "56px" },
        pageButtonsStyle: { color: "#94a3b8", fill: "#94a3b8", "&:hover:not(:disabled)": { backgroundColor: "rgba(20, 184, 166, 0.1)", color: "#14b8a6" }, "&:focus": { outline: "none" } }
    },
    noData: { style: { backgroundColor: "transparent" } }
};

const getStatusBadge = (status) => {
    switch (status?.toUpperCase()) {
        case "AVAILABLE": return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.15)]";
        case "ON_TRIP": return "border-blue-500/30 bg-blue-500/10 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.15)]";
        case "MAINTENANCE": return "border-amber-500/30 bg-amber-500/10 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)]";
        default: return "border-slate-500/30 bg-slate-500/10 text-slate-400";
    }
};

const getApprovalBadge = (status) => {
    switch (status?.toUpperCase()) {
        case "APPROVED": return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
        case "REJECTED": return "border-rose-500/30 bg-rose-500/10 text-rose-400";
        default: return "border-amber-500/30 bg-amber-500/10 text-amber-400";
    }
};

export default function Vehicles() {
    const [vehiclesList, setVehiclesList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [openAddModal, setOpenAddModal] = useState(false);
    const [openViewModal, setOpenViewModal] = useState(false);
    const [openUpdateModal, setOpenUpdateModal] = useState(false);
    const [selectedViewVehicle, setSelectedViewVehicle] = useState(null);
    const [selectedUpdateVehicle, setSelectedUpdateVehicle] = useState(null);

    const getVehicles = async () => {
        try {
            setLoading(true);
            const res = await getVehiclesApi();
            if (res.data.success) setVehiclesList(res.data.data || []);
        } catch (error) {
            console.log(error);
            showToast("error", error.response?.data?.message || "Vehicles fetch failed");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { getVehicles(); }, []);

    const handleAddVehicle = async (data) => {
        try {
            const res = await addVehicleApi(data);
            if (res.data.success) {
                showToast("success", "Vehicle added successfully");
                await getVehicles();
                setOpenAddModal(false);
                return true;
            }
            showToast("error", res.data.message || "Vehicle not added");
            return false;
        } catch (error) {
            console.log(error);
            showToast("error", error.response?.data?.message || "Vehicle add failed");
            return false;
        }
    };

    const handleUpdateVehicle = async (id, data) => {
        try {
            const res = await updateVehicleApi(id, data);
            if (res.data.success) {
                showToast("success", "Vehicle updated successfully");
                await getVehicles();
                return true;
            }
            showToast("error", res.data.message || "Vehicle not updated");
            return false;
        } catch (error) {
            console.log(error);
            showToast("error", error.response?.data?.message || "Vehicle update failed");
            return false;
        }
    };

    const handleVehicleStatus = async (id, currentStatus) => {
        try {
            const newStatus = currentStatus?.toUpperCase() === "AVAILABLE" ? "INACTIVE" : "AVAILABLE";
            const isDeactivating = newStatus === "INACTIVE";

            const result = await Swal.fire({
                title: isDeactivating ? "Make Vehicle Inactive?" : "Make Vehicle Available?",
                text: `Are you sure you want to change status to ${newStatus}?`,
                icon: "warning", showCancelButton: true, confirmButtonText: "Yes, proceed", cancelButtonText: "Cancel",
                background: "#0a0f1c", color: "#fff", confirmButtonColor: isDeactivating ? "#ef4444" : "#14b8a6", cancelButtonColor: "#334155",
                customClass: { popup: 'border border-white/10 rounded-2xl shadow-2xl' }
            });

            if (!result.isConfirmed) return;

            const res = await updateVehicleStatusApi(id, newStatus);
            if (res.data.success) {
                showToast("success", `Vehicle status changed to ${newStatus}`);
                await getVehicles();
            } else {
                showToast("error", res.data.message || "Status not updated");
            }
        } catch (error) {
            console.log(error);
            showToast("error", error.response?.data?.message || "Status update failed");
        }
    };

    const handleVehicleApproval = async (id, approval_status) => {
        try {
            const isRejecting = approval_status === "REJECTED";

            const result = await Swal.fire({
                title: isRejecting ? "Reject Vehicle?" : "Approve Vehicle?",
                text: `Are you sure you want to ${isRejecting ? "reject" : "approve"} this vehicle?`,
                icon: "warning", showCancelButton: true, confirmButtonText: "Yes, proceed", cancelButtonText: "Cancel",
                background: "#0a0f1c", color: "#fff", confirmButtonColor: isRejecting ? "#ef4444" : "#14b8a6", cancelButtonColor: "#334155",
                customClass: { popup: 'border border-white/10 rounded-2xl shadow-2xl' }
            });

            if (!result.isConfirmed) return;

            const res = await updateVehicleApprovalApi(id, approval_status);
            if (res.data.success) {
                showToast("success", `Vehicle ${approval_status.toLowerCase()} successfully`);
                await getVehicles();
            } else {
                showToast("error", res.data.message || "Vehicle approval failed");
            }
        } catch (error) {
            console.log(error);
            showToast("error", error.response?.data?.message || "Vehicle approval failed");
        }
    };

    // 🔥 Filter for Pending Table
    const pendingVehicles = vehiclesList.filter(v => !v.approval_status || v.approval_status === "PENDING");

    // Columns for the Main Table (No Approve/Reject)
    const columns = [
        {
            name: "Vehicle ID",
            selector: (row, index) => index + 1,
            sortable: true,
            width: "130px",
            cell: (row, index) => <span className="font-mono text-xs font-bold text-teal-400 bg-teal-500/10 px-2 py-1 rounded border border-teal-500/20">VH-{String(index + 1).padStart(3, "0")}</span>
        },
        {
            name: "Vehicle",
            selector: row => row.vehicle_type || "-",
            sortable: true,
            cell: row => (
                <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-400 border border-white/5"><Car size={14} /></div>
                    <span className="font-semibold text-white">{row.vehicle_type || "-"}</span>
                </div>
            )
        },
        {
            name: "Registration",
            selector: row => row.vehicle_number || "-",
            sortable: true,
            cell: row => <span className="font-mono text-[11px] font-medium tracking-wider text-slate-300 bg-white/5 px-2 py-1 rounded border border-white/10">{row.vehicle_number || "-"}</span>
        },
        {
            name: "Transporter",
            selector: row => row.transporter_name || row.transporter_id || "-",
            sortable: true,
            cell: row => <span className="text-xs text-slate-400">{row.transporter_name || row.transporter_id || "-"}</span>
        },
        {
            name: "Location",
            selector: row => row.location || "-",
            cell: row => <span className="inline-flex items-center gap-1.5 text-xs text-slate-400"><MapPin size={12} className="text-slate-500" />{row.location || "-"}</span>
        },
        {
            name: "Status",
            selector: row => row.status,
            width: "220px",
            cell: row => {
                const status = row.status?.toUpperCase();
                const isAvailable = status === "AVAILABLE";
                const canToggle = ["AVAILABLE", "INACTIVE"].includes(status);

                return (
                    <div className="flex items-center gap-3">
                        <button
                            type="button" disabled={!canToggle} onClick={() => handleVehicleStatus(row.vehicle_id, row.status)}
                            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-all duration-300 border ${isAvailable ? "bg-emerald-500/20 border-emerald-500/50" : "bg-slate-800 border-white/10"} ${canToggle ? "cursor-pointer" : "cursor-not-allowed opacity-40"}`}
                        >
                            <span className={`inline-block h-4 w-4 transform rounded-full transition-transform duration-300 ${isAvailable ? "translate-x-[22px] bg-emerald-400" : "translate-x-1 bg-slate-400"}`} />
                        </button>
                        <span className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${getStatusBadge(row.status)}`}>
                            <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" /></span>
                            {row.status?.replace("_", " ") || "-"}
                        </span>
                    </div>
                );
            }
        },
        {
            name: "Approval Status",
            selector: row => row.approval_status,
            width: "150px",
            cell: row => (
                <span className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${getApprovalBadge(row.approval_status)}`}>
                    {row.approval_status || "PENDING"}
                </span>
            )
        },
        {
            name: "Action",
            width: "120px",
            cell: row => (
                <div className="flex items-center gap-2">
                    <button onClick={() => { setSelectedUpdateVehicle(row); setOpenUpdateModal(true); }} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-teal-400 hover:bg-teal-500/10" title="Edit"><Edit size={15} /></button>
                    <button onClick={() => { setSelectedViewVehicle(row); setOpenViewModal(true); }} className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 hover:bg-blue-500/10" title="View"><Eye size={15} /></button>
                </div>
            )
        }
    ];

    const availableVehicles = vehiclesList.filter(v => v.status?.toUpperCase() === "AVAILABLE").length;
    const onTripVehicles = vehiclesList.filter(v => v.status?.toUpperCase() === "ON_TRIP").length;
    const maintenanceVehicles = vehiclesList.filter(v => v.status?.toUpperCase() === "MAINTENANCE").length;

    return (
        <div className="relative min-h-full bg-[#070a13] p-4 sm:p-6 lg:p-8 overflow-hidden">
            <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-teal-500/5 blur-[120px] rounded-full" />

            <div className="relative z-10 space-y-8">
                {/* Header */}
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        {/* <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2"><Truck size={24} className="text-teal-400" />Vehicles</h1>
                        <p className="mt-1 text-sm text-slate-400">Manage all registered vehicles.</p> */}
                    </div>
                    <button onClick={() => setOpenAddModal(true)} className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:bg-teal-400"><Plus size={18} strokeWidth={3} />Add Vehicle</button>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-slate-500/30">
                        <div className="flex items-center justify-between">
                            <div><p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Total Vehicles</p><h2 className="mt-2 text-3xl font-extrabold text-white">{vehiclesList.length}</h2></div>
                            <div className="rounded-xl border border-slate-500/20 bg-slate-500/10 p-3 text-slate-300"><Truck size={20} /></div>
                        </div>
                    </div>
                    <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-emerald-500/30">
                        <div className="flex items-center justify-between">
                            <div><p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Available</p><h2 className="mt-2 text-3xl font-extrabold text-white">{availableVehicles}</h2></div>
                            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-400"><CheckCircle2 size={20} /></div>
                        </div>
                    </div>
                    <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-blue-500/30">
                        <div className="flex items-center justify-between">
                            <div><p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">On Trip</p><h2 className="mt-2 text-3xl font-extrabold text-white">{onTripVehicles}</h2></div>
                            <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-blue-400"><MapPin size={20} /></div>
                        </div>
                    </div>
                    <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-amber-500/30">
                        <div className="flex items-center justify-between">
                            <div><p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Maintenance</p><h2 className="mt-2 text-3xl font-extrabold text-white">{maintenanceVehicles}</h2></div>
                            <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-amber-400"><Wrench size={20} /></div>
                        </div>
                    </div>
                </div>

                {/* 1. Main Table (All Vehicles) */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">
                    <div className="border-b border-white/5 px-5 py-4 sm:px-6">
                        <h2 className="text-lg font-bold text-white">Vehicle List</h2>
                        <p className="mt-1 text-xs text-slate-400">{vehiclesList.length} vehicles registered</p>
                    </div>
                    <DataTable
                        columns={columns}
                        data={vehiclesList}
                        customStyles={tableStyles}
                        progressPending={loading}
                        pagination
                        paginationPerPage={5}
                        paginationRowsPerPageOptions={[5, 10, 15, 20, 30]}
                        responsive
                        persistTableHead
                        noDataComponent={
                            <div className="py-16 text-center">
                                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800/50 border border-white/5 text-slate-500"><Truck size={22} /></div>
                                <p className="text-sm font-semibold text-slate-300">No vehicles found</p>
                            </div>
                        } />
                </div>

                {/* 2. Pending Table (Only Pending) */}
                <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 p-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                <Clock size={20} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-white">Pending Vehicle Approvals</h2>
                                <p className="text-xs text-slate-400">Review and approve new vehicles.</p>
                            </div>
                        </div>
                        <span className="rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-400">
                            {pendingVehicles.length} Pending
                        </span>
                    </div>

                    <div className="p-0">
                        <PendingVehicleTable
                            vehicles={pendingVehicles}
                            onView={(row) => { setSelectedViewVehicle(row); setOpenViewModal(true); }}
                            onApproveReject={handleVehicleApproval}
                        />
                    </div>
                </div>
            </div>

            {/* Modals */}
            <AddVehicleModal open={openAddModal} setOpen={setOpenAddModal} onAdd={handleAddVehicle} />
            <VehicleViewModal open={openViewModal} setOpen={setOpenViewModal} vehicle={selectedViewVehicle} />
            <VehicleUpdateModal open={openUpdateModal} setOpen={setOpenUpdateModal} vehicle={selectedUpdateVehicle} onUpdate={handleUpdateVehicle} />
        </div>
    );
}
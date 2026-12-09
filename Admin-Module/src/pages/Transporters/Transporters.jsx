
import { useState, useEffect } from "react";
import { Truck, Plus, Clock } from "lucide-react";
import Swal from "sweetalert2";

import {
    getTransportersApi,
    transporterStatsApi,
    addTransporterApi,
    updateTransporterApi,
    updateTransporterStatusApi,
    approveProfileApi,
    rejectProfileApi,
    getTransporterProfileDetailsApi
} from "../../services/transporter.service";

import TransporterCards from "./TransporterCards";
import TransporterTable from "./TransporterTable";
import PendingTransporterTable from "./PendingTransporterTable";
import TransporterAddModal from "./TransporterAddModal";
import TransporterUpdateModal from "./TransporterUpdateModal";
import TransporterViewModal from "./TransporterViewModal";

// 🔥 Reusable Toast
const showToast = (icon, title) => {
    Swal.fire({
        toast: true, position: "top-end", icon: icon, title: title,
        showConfirmButton: false, timer: 3000, timerProgressBar: true,
        background: "#0a0f1c", color: "#fff"
    });
};

function Transporters() {
    const [transporters, setTransporters] = useState([]);
    const [stats, setStats] = useState({
        totalTransporters: 0, activeTransporters: 0, inactiveTransporters: 0, pendingProfiles: 0
    });

    // Modals States
    const [open, setOpen] = useState(false);
    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [mobile, setmobile] = useState("");
    const [pass, setpass] = useState("");

    const [updateOpen, setUpdateOpen] = useState(false);
    const [selectedTransporter, setSelectedTransporter] = useState(null);

    const [viewOpen, setViewOpen] = useState(false);
    const [viewTransporter, setViewTransporter] = useState(null);

    useEffect(() => {
        fetchTransporters();
    }, []);

    const fetchTransporters = async () => {
        try {
            const [list, statsRes] = await Promise.all([
                getTransportersApi(),
                transporterStatsApi()
            ]);
            setTransporters(list?.data?.data || []);
            setStats(statsRes?.data?.data || { totalTransporters: 0, activeTransporters: 0, inactiveTransporters: 0, pendingProfiles: 0 });
        } catch (err) {
            console.log(err);
            showToast("error", "Failed to load transporters");
        }
    };

    // Add Transporter
    const addTransporter = async () => {
        try {
            const data = { transporter_name: name, email, mobile_number: mobile, password: pass };
            const response = await addTransporterApi(data);
            if (response.data.success) {
                showToast("success", "Transporter added successfully");
                setOpen(false);
                setname(""); setemail(""); setmobile(""); setpass("");
                fetchTransporters();
            }
        } catch (err) {
            showToast("error", err.response?.data?.message || "Error adding transporter");
        }
    };

    // Edit Transporter
    const editTransporter = (data) => {
        setSelectedTransporter(data);
        setUpdateOpen(true);
    };

    // Update Transporter
    const updateTransporter = async () => {
        try {
            const data = {
                transporter_name: selectedTransporter.transporter_name,
                email: selectedTransporter.email,
                mobile_number: selectedTransporter.mobile_number
            };
            const response = await updateTransporterApi(selectedTransporter.transporter_id, data);
            if (response.data.success) {
                showToast("success", "Transporter updated successfully");
                setUpdateOpen(false);
                setSelectedTransporter(null);
                fetchTransporters();
            }
        } catch (err) {
            showToast("error", err.response?.data?.message || "Update failed");
        }
    };

    // View Details
    const viewTransporterDetails = async (transporter) => {
        try {
            const response = await getTransporterProfileDetailsApi(transporter.transporter_id);
            if (response.data.success) {
                setViewTransporter(response.data.data);
                setViewOpen(true);
            }
        } catch (err) {
            showToast("error", "Unable to fetch details");
        }
    };

    // Account Status Toggle
    const handleTransporterStatus = async (transporter, newStatus) => {
        try {
            const isBlocking = newStatus === "BLOCKED";
            const result = await Swal.fire({
                title: isBlocking ? "Block Transporter?" : "Activate Transporter?",
                text: `Are you sure you want to ${isBlocking ? "block" : "activate"} ${transporter.transporter_name}?`,
                icon: "warning", showCancelButton: true, confirmButtonText: "Yes", cancelButtonText: "Cancel",
                background: "#0a0f1c", color: "#fff", confirmButtonColor: isBlocking ? "#ef4444" : "#14b8a6"
            });
            if (!result.isConfirmed) return;

            const response = await updateTransporterStatusApi(transporter.transporter_id, { account_status: newStatus });
            if (response.data.success) {
                fetchTransporters();
                showToast("success", `Status updated to ${newStatus}`);
            }
        } catch (err) {
            showToast("error", "Status update failed");
        }
    };

    // Profile Approve/Reject
    const handleProfileStatus = async (transporter, status) => {
        try {
            let response;

            if (status === "APPROVED") {
                const result = await Swal.fire({
                    title: "Approve Profile?", text: `Approve ${transporter.transporter_name}?`, icon: "question",
                    showCancelButton: true, confirmButtonText: "Approve",
                    background: "#0a0f1c", color: "#fff", confirmButtonColor: "#14b8a6"
                });

                if (!result.isConfirmed) return;

                response = await approveProfileApi(transporter.transporter_id);

            } else {
                const result = await Swal.fire({
                    title: "Reject Profile?", input: "textarea", inputLabel: "Rejection Reason",
                    inputPlaceholder: "Enter rejection reason...", inputValidator: value => !value?.trim() ? "Reason is required" : null,
                    showCancelButton: true, confirmButtonText: "Reject",
                    background: "#0a0f1c", color: "#fff", confirmButtonColor: "#e11d48"
                });

                if (!result.isConfirmed) return;

                response = await rejectProfileApi(transporter.transporter_id, {
                    profile_rejection_reason: result.value.trim()
                });
            }

            if (response.data.success) {
                fetchTransporters();
                showToast("success", `Profile ${status.toLowerCase()} successfully`);
            }
        } catch (err) {
            showToast("error", err.response?.data?.message || "Failed to update profile status");
        }
    };

    // 🔥 Filter ONLY PENDING for the bottom table
    const pendingList = transporters.filter(t => t.profile_status === "PENDING");

    return (
        <div className="relative min-h-full bg-[#070a13] p-4 sm:p-6 lg:p-8 overflow-hidden">
            <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full" />

            <div className="relative z-10 space-y-8">
                {/* Header */}
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        {/* <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
                            <Truck size={24} className="text-teal-400" /> Transporters
                        </h1>
                        <p className="mt-1 text-sm text-slate-400">Manage all registered transport partners.</p> */}
                    </div>
                    <button onClick={() => setOpen(true)} className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:bg-teal-400">
                        <Plus size={18} strokeWidth={3} /> Add Transporter
                    </button>
                </div>

                {/* Stats */}
                <TransporterCards
                    totalTransporter={stats.totalTransporters}
                    activeTransporter={stats.activeTransporters}
                    inactiveTransporter={stats.inactiveTransporters}
                    pendingProfiles={stats.pendingProfiles}
                />

                {/* 1. Main Table (No Approve/Reject) */}
                <div>
                    {/* <div className="mb-3">
                        <h2 className="text-lg font-bold text-white">All Registered Transporters</h2>
                        <p className="text-xs text-slate-400">Manage accounts and active transporters.</p>
                    </div> */}
                    <TransporterTable
                        transporters={transporters}
                        onEdit={editTransporter}
                        onView={viewTransporterDetails}
                        onStatusChange={handleTransporterStatus}
                    />
                </div>

                {/* 2. Pending Table (Only Pending) */}
                <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 p-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                <Clock size={20} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-white">Pending Registrations</h2>
                                <p className="text-xs text-slate-400">Review and approve new transporter profiles.</p>
                            </div>
                        </div>
                        <span className="rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-400">
                            {pendingList.length} Pending
                        </span>
                    </div>

                    <div className="p-0">
                        <PendingTransporterTable
                            transporters={pendingList}
                            onView={viewTransporterDetails}
                            onProfileStatusChange={handleProfileStatus}
                        />
                    </div>
                </div>
            </div>

            {/* Modals */}
            <TransporterAddModal open={open} setOpen={setOpen} name={name} setname={setname} email={email} setemail={setemail} mobile={mobile} setmobile={setmobile} pass={pass} setpass={setpass} addTransporter={addTransporter} />
            <TransporterUpdateModal open={updateOpen} setOpen={setUpdateOpen} selectedTransporter={selectedTransporter} setSelectedTransporter={setSelectedTransporter} updateTransporter={updateTransporter} />
            <TransporterViewModal open={viewOpen} setOpen={setViewOpen} transporter={viewTransporter} />
        </div>
    );
}

export default Transporters;

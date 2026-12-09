
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { FileText } from "lucide-react";

import {
    getTransportRequestsApi,
    updateBookingRequestApi,
    getAvailableVehiclesApi,
    getAvailableDriversApi,
    assignVehicleDriverApi
} from "../../services/booking.service";

import RequestStats from "./RequestStats";
import RequestTable from "./RequestTable";
import RequestDetailsModal from "./RequestDetailsModal";
import AssignVehicleDriverModal from "./AssignVehicleDriverModal";

const TransportRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(false);
    const [updatingId, setUpdatingId] = useState(null);
    const [filter, setFilter] = useState("ALL");
    const [selectedRequest, setSelectedRequest] = useState(null);

    const [assignRequest, setAssignRequest] = useState(null);
    const [vehicles, setVehicles] = useState([]);
    const [drivers, setDrivers] = useState([]);
    const [resourceLoading, setResourceLoading] = useState(false);
    const [assigning, setAssigning] = useState(false);

    const fetchRequests = async () => {
        try {
            setLoading(true);
            const res = await getTransportRequestsApi();
            setRequests(res.data?.data || []);
        } catch (error) {
            console.log("Booking Requests Error:", error);
            Swal.fire("Error", error.response?.data?.message || "Failed to fetch requests", "error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    // Accept click: fetch available vehicles and drivers
    const handleUpdate = async (request, status) => {
        if (status === "ACCEPTED") {
            try {
                setResourceLoading(true);

                const [vehicleRes, driverRes] = await Promise.all([
                    getAvailableVehiclesApi(),
                    getAvailableDriversApi()
                ]);

                const availableVehicles = vehicleRes.data?.data || [];
                const availableDrivers = driverRes.data?.data || [];

                setVehicles(availableVehicles);
                setDrivers(availableDrivers);

                setSelectedRequest(null);
                setAssignRequest(request);

                if (!availableVehicles.length || !availableDrivers.length) {
                    Swal.fire({
                        title: "Resources Unavailable",
                        text: !availableVehicles.length
                            ? "No approved and available vehicles found."
                            : "No available drivers found.",
                        icon: "warning",
                        background: "#0a0f1c",
                        color: "#fff"
                    });
                }
            } catch (error) {
                Swal.fire(
                    "Error",
                    error.response?.data?.message || "Unable to fetch available vehicles and drivers",
                    "error"
                );
            } finally {
                setResourceLoading(false);
            }
            return;
        }

        const result = await Swal.fire({
            title: "Are you sure?",
            text: "Do you want to reject this request?",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Reject",
            cancelButtonText: "Cancel",
            background: "#0a0f1c",
            color: "#fff"
        });

        if (!result.isConfirmed) return;

        try {
            setUpdatingId(request.assignment_id);

            await updateBookingRequestApi({
                assignment_id: request.assignment_id,
                status: "REJECTED"
            });

            Swal.fire({
                title: "Success",
                text: "Request rejected successfully",
                icon: "success",
                background: "#0a0f1c",
                color: "#fff"
            });

            setSelectedRequest(null);
            fetchRequests();
        } catch (error) {
            Swal.fire("Error", error.response?.data?.message || "Unable to reject request", "error");
        } finally {
            setUpdatingId(null);
        }
    };

    // Confirm Accept: accept booking, then assign selected vehicle and driver
    const handleConfirmAccept = async (vehicleId, driverId) => {
        try {
            setAssigning(true);

            await updateBookingRequestApi({
                assignment_id: assignRequest.assignment_id,
                status: "ACCEPTED"
            });

            await assignVehicleDriverApi({
                booking_id: assignRequest.booking_id,
                vehicle_id: vehicleId,
                driver_id: driverId
            });

            setAssignRequest(null);

            await Swal.fire({
                title: "Success",
                text: "Booking accepted and vehicle-driver assigned successfully",
                icon: "success",
                background: "#0a0f1c",
                color: "#fff"
            });

            fetchRequests();
        } catch (error) {
            Swal.fire(
                "Error",
                error.response?.data?.message || "Booking accepted, but vehicle-driver assignment may have failed. Please check the booking before retrying.",
                "error"
            );
        } finally {
            setAssigning(false);
        }
    };

    const filteredRequests = requests.filter(request => filter === "ALL" || request.assignment_status === filter);

    return (
        <div className="relative min-h-full overflow-hidden bg-[#070a13] p-4 sm:p-6 lg:p-8">
            <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-teal-500/5 blur-[120px]" />

            <div className="relative z-10">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-white">
                            <FileText size={24} className="text-teal-400" />
                            Transport Requests
                        </h1>
                        <p className="mt-1 text-sm text-slate-400">
                            Manage and respond to your transport booking requests.
                        </p>
                    </div>

                    <button
                        onClick={fetchRequests}
                        disabled={loading}
                        className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 hover:bg-white/10 disabled:opacity-50"
                    >
                        Refresh
                    </button>
                </div>

                <RequestStats requests={requests} />

                <RequestTable
                    requests={filteredRequests}
                    loading={loading}
                    filter={filter}
                    setFilter={setFilter}
                    onView={setSelectedRequest}
                    onUpdate={handleUpdate}
                    updatingId={updatingId}
                />

                {selectedRequest && (
                    <RequestDetailsModal
                        request={selectedRequest}
                        onClose={() => setSelectedRequest(null)}
                        onUpdate={handleUpdate}
                        updatingId={updatingId}
                    />
                )}

                {assignRequest && (
                    <AssignVehicleDriverModal
                        request={assignRequest}
                        vehicles={vehicles}
                        drivers={drivers}
                        loading={resourceLoading}
                        assigning={assigning}
                        onClose={() => !assigning && setAssignRequest(null)}
                        onConfirm={handleConfirmAccept}
                    />
                )}
            </div>
        </div>
    );
};

export default TransportRequests;

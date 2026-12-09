
import { useEffect, useState } from "react";
import { Route as RouteIcon, RefreshCw } from "lucide-react";
import Swal from "sweetalert2";

import BookingRequestTable from "./BookingRequestTable";
import AssignTransporterModal from "./AssignTransporterModal";

import {
    getBookingRequestsApi,
    getActiveTransportersApi,
    assignTransporterApi
} from "../../services/booking.service";

function BookingRequests() {
    const [bookings, setBookings] = useState([]);
    const [transporters, setTransporters] = useState([]);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [selectedTransporter, setSelectedTransporter] = useState("");

    const [loading, setLoading] = useState(true);
    const [assignLoading, setAssignLoading] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [error, setError] = useState("");

    const getBookingRequests = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getBookingRequestsApi();
            const data = response.data?.data || response.data?.bookings || [];

            setBookings(Array.isArray(data) ? data : []);
        } catch (error) {
            console.log(error);
            setError(error.response?.data?.message || "Failed to load booking requests");
        } finally {
            setLoading(false);
        }
    };

    const getActiveTransporters = async () => {
        try {
            const response = await getActiveTransportersApi();
            const data = response.data?.data || response.data?.transporters || [];

            setTransporters(Array.isArray(data) ? data : []);
        } catch (error) {
            console.log(error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.response?.data?.message || "Failed to load transporters"
            });
        }
    };

    useEffect(() => {
        getBookingRequests();
    }, []);

    const handleAssignClick = async (booking) => {
        setSelectedBooking(booking);
        setSelectedTransporter("");
        await getActiveTransporters();
        setModalOpen(true);
    };

    const handleAssignTransporter = async (totalAmount) => {
        if (!selectedTransporter) {
            return Swal.fire({
                icon: "warning",
                title: "Select Transporter",
                text: "Please select a transporter first."
            });
        }

        try {
            setAssignLoading(true);

            const response = await assignTransporterApi({
                booking_id: selectedBooking.booking_id,
                transporter_id: selectedTransporter,
                total_amount: totalAmount
            });

            await Swal.fire({
                icon: "success",
                title: "Assigned Successfully",
                text: response.data?.message || "Transporter assigned successfully."
            });

            setModalOpen(false);
            setSelectedBooking(null);
            setSelectedTransporter("");

            await getBookingRequests();
        } catch (error) {
            console.log(error);

            Swal.fire({
                icon: "error",
                title: "Assignment Failed",
                text: error.response?.data?.message || "Unable to assign transporter."
            });
        } finally {
            setAssignLoading(false);
        }
    };

    return (
        <div className="relative min-h-full overflow-hidden bg-[#070a13] p-4 sm:p-6 lg:p-8">
            <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-500/5 blur-[120px]" />

            <div className="relative z-10">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-teal-400">
                            <RouteIcon size={12} /> Operations
                        </p>

                        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white">
                            Booking Requests
                        </h1>

                        <p className="mt-1 text-sm text-slate-400">
                            Manage booking requests and assign transporters.
                        </p>
                    </div>

                    <button
                        onClick={getBookingRequests}
                        disabled={loading}
                        className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 disabled:opacity-50"
                    >
                        <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
                        Refresh
                    </button>
                </div>

                {error ? (
                    <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-5 text-center text-sm text-rose-400">
                        {error}
                        <button onClick={getBookingRequests} className="ml-3 underline">
                            Retry
                        </button>
                    </div>
                ) : loading ? (
                    <div className="py-12 text-center text-sm text-slate-400">
                        Loading booking requests...
                    </div>
                ) : (
                    <BookingRequestTable
                        bookings={bookings}
                        onAssign={handleAssignClick}
                    />
                )}
            </div>

            {modalOpen && (
                <AssignTransporterModal
                    booking={selectedBooking}
                    transporters={transporters}
                    selectedTransporter={selectedTransporter}
                    setSelectedTransporter={setSelectedTransporter}
                    onClose={() => setModalOpen(false)}
                    onAssign={handleAssignTransporter}
                    loading={assignLoading}
                />
            )}
        </div>
    );
}

export default BookingRequests;

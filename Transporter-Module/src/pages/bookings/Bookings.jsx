
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { Truck } from "lucide-react";
import BookingStats from "./BookingStats";
import BookingTable from "./BookingTable";
import BookingDetailsModal from "./BookingDetailsModal";
import {
    getMyBookingsApi,
    updateBookingStatusApi
} from "../../services/booking.service";

const showToast = (icon, title) => {
    Swal.fire({
        toast: true,
        position: "top-end",
        icon,
        title,
        showConfirmButton: false,
        timer: 3000,
        background: "#0a0f1c",
        color: "#fff"
    });
};

const Bookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [updating, setUpdating] = useState(false);

    const fetchBookings = async () => {
        try {
            setLoading(true);
            const res = await getMyBookingsApi();
            const data = res.data?.data || [];

            setBookings(data);
            return data;
        } catch (error) {
            console.log(error);
            showToast("error", "Failed to load bookings");
            return null;
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleStatusUpdate = async (booking, status) => {
        const statusText = status.replaceAll("_", " ");

        const result = await Swal.fire({
            title: "Update Booking Status?",
            text: `Are you sure you want to change status to ${statusText}?`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Yes, Update",
            cancelButtonText: "Cancel",
            background: "#0a0f1c",
            color: "#fff",
            confirmButtonColor: "#0d9488",
            cancelButtonColor: "#475569"
        });

        if (!result.isConfirmed) return;

        try {
            setUpdating(true);

            const res = await updateBookingStatusApi({
                booking_id: booking.booking_id,
                status
            });

            if (!res.data.success) {
                showToast("error", res.data.message || "Status update failed");
                return;
            }

            showToast("success", "Booking status updated successfully");

            const updatedBookings = await fetchBookings();

            if (updatedBookings) {
                const updatedBooking = updatedBookings.find(
                    item => item.booking_id === booking.booking_id
                );

                setSelectedBooking(updatedBooking || null);
            }
        } catch (error) {
            console.log(error);
            showToast(
                "error",
                error.response?.data?.message || "Failed to update booking status"
            );
        } finally {
            setUpdating(false);
        }
    };

    return (
        <div className="relative min-h-full bg-[#070a13] p-4 sm:p-6 lg:p-8 overflow-hidden">

            <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-teal-500/5 blur-[120px] rounded-full" />

            <div className="relative z-10 space-y-6">

                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
                        <Truck size={24} className="text-teal-400" />
                        My Bookings
                    </h1>
                    <p className="mt-1 text-sm text-slate-400">
                        Manage your accepted and ongoing bookings.
                    </p>
                </div>

                <BookingStats bookings={bookings} />

                <BookingTable
                    bookings={bookings}
                    loading={loading}
                    onRefresh={fetchBookings}
                    onView={setSelectedBooking}
                />

            </div>

            {selectedBooking && (
                <BookingDetailsModal
                    booking={selectedBooking}
                    onClose={() => setSelectedBooking(null)}
                    onUpdate={handleStatusUpdate}
                    updating={updating}
                />
            )}
        </div>
    );
};

export default Bookings;

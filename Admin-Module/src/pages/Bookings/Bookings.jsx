
import { useEffect, useState } from "react";
import { Route as RouteIcon, X } from "lucide-react";
import BookingStats from "./BookingStats";
import BookingTable from "./BookingTable";
import { getBookingHistoryApi } from "../../services/booking.service";

function Booking() {
    const [bookings, setBookings] = useState([]);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const getBookings = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getBookingHistoryApi();
            const data = response.data?.data || response.data?.bookings || [];

            setBookings(Array.isArray(data) ? data : []);
        } catch (error) {
            console.log(error);
            setError(error.response?.data?.message || "Failed to load bookings");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getBookings();
    }, []);

    const handleView = (booking) => {
        setSelectedBooking(booking);
    };

    return (
        <div className="relative min-h-full bg-[#070a13] p-4 sm:p-6 lg:p-8 overflow-hidden">
            <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full" />

            <div className="relative z-10">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-400 flex items-center gap-1.5">
                            <RouteIcon size={12} /> Operations
                        </p>
                        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white">
                            Bookings
                        </h1>
                        <p className="mt-1 text-sm text-slate-400">
                            Manage and track customer shipments.
                        </p>
                    </div>
                </div>

                <BookingStats bookings={bookings} />

                {error ? (
                    <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-5 text-center text-sm text-rose-400">
                        {error}
                        <button onClick={getBookings} className="ml-3 underline">
                            Retry
                        </button>
                    </div>
                ) : loading ? (
                    <div className="py-10 text-center text-sm text-slate-400">
                        Loading bookings...
                    </div>
                ) : (
                    <BookingTable bookings={bookings} onView={handleView} />
                )}
            </div>

            {selectedBooking && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
                    onClick={() => setSelectedBooking(null)}
                >
                    <div
                        className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#0d1424] shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between border-b border-white/10 p-5">
                            <div>
                                <h2 className="text-lg font-bold text-white">
                                    Booking Details
                                </h2>
                                <p className="mt-1 text-xs text-teal-400">
                                    {selectedBooking.booking_number}
                                </p>
                            </div>

                            <button
                                onClick={() => setSelectedBooking(null)}
                                className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="grid max-h-[65vh] grid-cols-1 gap-4 overflow-y-auto p-5 sm:grid-cols-2">
                            {[
                                ["Customer", selectedBooking.customer_name],
                                ["Customer Mobile", selectedBooking.mobile_number],
                                ["Transporter", selectedBooking.transporter_name],
                                ["Transporter Mobile", selectedBooking.transporter_mobile],
                                ["Pickup Location", selectedBooking.pickup_location],
                                ["Drop Location", selectedBooking.drop_location],
                                ["Vehicle Number", selectedBooking.vehicle_number],
                                ["Vehicle Type", selectedBooking.vehicle_type],
                                ["Driver Name", selectedBooking.driver_name],
                                ["Driver Mobile", selectedBooking.driver_mobile],
                                ["Total Amount", selectedBooking.total_amount != null ? `₹${selectedBooking.total_amount}` : "-"],
                                ["Booking Date", selectedBooking.created_at ? new Date(selectedBooking.created_at).toLocaleDateString("en-IN") : "-"],
                                ["Status", selectedBooking.status?.replaceAll("_", " ")]
                            ].map(([label, value]) => (
                                <div key={label} className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                                    <p className="text-xs text-slate-500">{label}</p>
                                    <p className="mt-2 break-words text-sm font-semibold text-white">
                                        {value || "-"}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-end border-t border-white/10 p-5">
                            <button
                                onClick={() => setSelectedBooking(null)}
                                className="rounded-lg bg-teal-500 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-400"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Booking;

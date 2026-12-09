
import {
    X, MapPin, User, Truck, CalendarDays,
    Mail, Phone, IndianRupee, CheckCircle
} from "lucide-react";

const BookingDetailsModal = ({ booking, onClose, onUpdate, updating }) => {
    const getStatusStyle = (status) => {
        const styles = {
            ACCEPTED: "bg-blue-500/10 text-blue-400 border-blue-500/20",
            IN_TRANSIT: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
            DELIVERED: "bg-green-500/10 text-green-400 border-green-500/20",
            CANCELLED: "bg-red-500/10 text-red-400 border-red-500/20"
        };

        return styles[status] || "bg-slate-500/10 text-slate-400 border-slate-500/20";
    };

    const InfoItem = ({ label, value, icon: Icon }) => (
        <div className="rounded-xl border border-white/5 bg-[#070a13] p-3">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {label}
            </p>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-200 break-all">
                {Icon && <Icon size={15} className="shrink-0 text-teal-400" />}
                {value || "-"}
            </div>
        </div>
    );

    const status = booking.booking_status;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm">
            <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0a0f1c] shadow-2xl">

                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/5 bg-[#0a0f1c] px-5 py-4">
                    <div>
                        <h2 className="text-lg font-bold text-white">
                            Booking Details
                        </h2>
                        <p className="mt-1 text-xs text-slate-400">
                            {booking.booking_number}
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="space-y-6 p-5">

                    {/* Booking Information */}
                    <section>
                        <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-teal-400">
                            <CalendarDays size={17} />
                            Booking Information
                        </h3>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <InfoItem label="Booking Number" value={booking.booking_number} />
                            <InfoItem label="Booking ID" value={booking.booking_id} />
                            <InfoItem
                                label="Booking Date"
                                value={booking.created_at
                                    ? new Date(booking.created_at).toLocaleString("en-IN")
                                    : "-"}
                            />
                            <InfoItem
                                label="Assigned Date"
                                value={booking.assigned_at
                                    ? new Date(booking.assigned_at).toLocaleString("en-IN")
                                    : "-"}
                            />
                            <InfoItem
                                label="Total Amount"
                                value={`₹${booking.total_amount || "0.00"}`}
                                icon={IndianRupee}
                            />
                            <div className="rounded-xl border border-white/5 bg-[#070a13] p-3">
                                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                    Booking Status
                                </p>
                                <span className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-bold ${getStatusStyle(status)}`}>
                                    {(status || "UNKNOWN").replaceAll("_", " ")}
                                </span>
                            </div>
                        </div>
                    </section>

                    {/* Route Information */}
                    <section>
                        <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-teal-400">
                            <MapPin size={17} />
                            Route Information
                        </h3>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <InfoItem label="Pickup Location" value={booking.pickup_location} icon={MapPin} />
                            <InfoItem label="Drop Location" value={booking.drop_location} icon={MapPin} />
                        </div>
                    </section>

                    {/* Customer Information */}
                    <section>
                        <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-teal-400">
                            <User size={17} />
                            Customer Information
                        </h3>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <InfoItem label="Customer Name" value={booking.customer_name} icon={User} />
                            <InfoItem label="Email" value={booking.email} icon={Mail} />
                            <InfoItem label="Mobile Number" value={booking.mobile_number} icon={Phone} />
                            <InfoItem label="Profile Name" value={booking.full_name} />
                            <InfoItem label="City" value={booking.city} />
                            <InfoItem label="State" value={booking.state} />
                            <InfoItem label="Address" value={booking.address} />
                            <InfoItem label="Pincode" value={booking.pincode} />
                        </div>
                    </section>

                    {/* Vehicle Information */}
                    <section>
                        <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-teal-400">
                            <Truck size={17} />
                            Vehicle Information
                        </h3>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <InfoItem label="Vehicle Number" value={booking.vehicle_number} />
                            <InfoItem label="Vehicle Type" value={booking.vehicle_type} />
                            <InfoItem
                                label="Capacity"
                                value={booking.capacity ? `${booking.capacity} Ton` : "-"}
                            />
                        </div>
                    </section>

                    {/* Driver Information */}
                    <section>
                        <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-teal-400">
                            <User size={17} />
                            Driver Information
                        </h3>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <InfoItem label="Driver Name" value={booking.driver_name} icon={User} />
                            <InfoItem label="Driver Mobile" value={booking.driver_mobile} icon={Phone} />
                        </div>
                    </section>

                    {/* Status Actions */}
                    {(status === "ACCEPTED" || status === "IN_TRANSIT") && (
                        <section className="border-t border-white/5 pt-5">
                            <h3 className="mb-3 text-sm font-bold text-white">
                                Update Booking Status
                            </h3>

                            <div className="flex flex-wrap gap-3">
                                {status === "ACCEPTED" && (
                                    <button
                                        onClick={() => onUpdate(booking, "IN_TRANSIT")}
                                        disabled={updating}
                                        className="rounded-xl bg-yellow-500 px-5 py-2.5 text-sm font-bold text-black transition hover:bg-yellow-400 disabled:opacity-50"
                                    >
                                        {updating ? "Updating..." : "Start Trip"}
                                    </button>
                                )}

                                {status === "IN_TRANSIT" && (
                                    <>
                                        <button
                                            onClick={() => onUpdate(booking, "DELIVERED")}
                                            disabled={updating}
                                            className="flex items-center gap-2 rounded-xl bg-green-500 px-5 py-2.5 text-sm font-bold text-black transition hover:bg-green-400 disabled:opacity-50"
                                        >
                                            <CheckCircle size={16} />
                                            {updating ? "Updating..." : "Mark Delivered"}
                                        </button>

                                        <button
                                            onClick={() => onUpdate(booking, "CANCELLED")}
                                            disabled={updating}
                                            className="rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-2.5 text-sm font-bold text-red-400 transition hover:bg-red-500/20 disabled:opacity-50"
                                        >
                                            Cancel Booking
                                        </button>
                                    </>
                                )}
                            </div>
                        </section>
                    )}

                    {(status === "DELIVERED" || status === "CANCELLED") && (
                        <div className="rounded-xl border border-white/5 bg-[#070a13] p-4 text-center">
                            <p className="text-sm font-semibold text-slate-300">
                                This booking is {status.toLowerCase()}.
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                                No further status updates are available.
                            </p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default BookingDetailsModal;

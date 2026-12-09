import { X, MapPin, Calendar, IndianRupee, FileText } from "lucide-react";

const RequestDetailsModal = ({ request, onClose, onUpdate, updatingId }) => {
    if (!request) return null;

    const details = [
        { label: "Booking Number", value: request.booking_number },
        { label: "Booking ID", value: request.booking_id },
        { label: "Assignment ID", value: request.assignment_id },
        { label: "Pickup Location", value: request.pickup_location, icon: MapPin },
        { label: "Drop Location", value: request.drop_location, icon: MapPin },
        { label: "Booking Amount", value: `₹${Number(request.total_amount || 0).toLocaleString("en-IN")}`, icon: IndianRupee },
        { label: "Created At", value: request.created_at ? new Date(request.created_at).toLocaleString("en-IN") : "-", icon: Calendar },
        { label: "Booking Status", value: request.booking_status },
        { label: "Assignment Status", value: request.assignment_status },
        { label: "Customer ID", value: request.customer_id }
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                    <div>
                        <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                            <FileText size={20} className="text-teal-400" />
                            Booking Details
                        </h2>
                        <p className="mt-1 text-xs text-slate-400">
                            {request.booking_number}
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="grid max-h-[65vh] grid-cols-1 gap-4 overflow-y-auto p-6 sm:grid-cols-2">
                    {details.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div key={index} className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
                                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                    {item.label}
                                </p>
                                <p className="flex items-start gap-2 break-all text-sm font-medium text-slate-200">
                                    {Icon && <Icon size={15} className="mt-0.5 shrink-0 text-teal-400" />}
                                    {item.value || "-"}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {request.assignment_status === "ASSIGNED" && (
                    <div className="flex justify-end gap-3 border-t border-white/10 px-6 py-4">
                        <button
                            onClick={() => onUpdate(request, "REJECTED")}
                            disabled={updatingId === request.assignment_id}
                            className="rounded-lg border border-rose-500/30 px-4 py-2 text-sm font-semibold text-rose-400 hover:bg-rose-500/10 disabled:opacity-40"
                        >
                            Reject
                        </button>

                        <button
                            onClick={() => onUpdate(request, "ACCEPTED")}
                            disabled={updatingId === request.assignment_id}
                            className="rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-400 disabled:opacity-40"
                        >
                            Accept Request
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RequestDetailsModal;
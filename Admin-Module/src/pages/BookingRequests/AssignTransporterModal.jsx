
import { useState } from "react";
import { X, Truck, MapPin } from "lucide-react";

function AssignTransporterModal({
    booking,
    transporters,
    selectedTransporter,
    setSelectedTransporter,
    onClose,
    onAssign,
    loading
}) {
    const [amount, setAmount] = useState(booking?.total_amount || "");
    if (!booking) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            onClick={onClose}
        >
            <div
                className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0d1424] shadow-2xl"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex items-center justify-between border-b border-white/10 p-5">
                    <div>
                        <h2 className="text-lg font-bold text-white">
                            Assign Transporter
                        </h2>
                        <p className="mt-1 text-xs text-teal-400">
                            {booking.booking_number}
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="space-y-5 p-5">\n                    <div><label className="mb-2 block text-xs font-semibold text-slate-400">Final customer price (₹)</label><input type="number" min="1" step="0.01" required value={amount} onChange={e => setAmount(e.target.value)} disabled={loading} placeholder="Enter final booking amount" className="w-full rounded-xl border border-white/10 bg-[#111c30] px-4 py-3 text-sm text-white outline-none focus:border-teal-500" /></div>
                    <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                        <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-300">
                            <MapPin size={14} className="text-teal-400" />
                            Booking Route
                        </div>

                        <p className="text-sm font-semibold text-white">
                            {booking.pickup_location || "-"}
                        </p>

                        <div className="my-2 ml-1 h-5 border-l border-dashed border-slate-600" />

                        <p className="text-sm font-semibold text-white">
                            {booking.drop_location || "-"}
                        </p>

                        <div className="mt-3 flex justify-between border-t border-white/5 pt-3 text-xs">
                            <span className="text-slate-500">
                                Customer: {booking.customer_name || "-"}
                            </span>
                            <span className="font-semibold text-teal-400">
                                ₹{Number(booking.total_amount || 0).toLocaleString("en-IN")}
                            </span>
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-xs font-semibold text-slate-400">
                            Select Active Transporter
                        </label>

                        <select
                            value={selectedTransporter}
                            onChange={e => setSelectedTransporter(e.target.value)}
                            disabled={loading}
                            className="w-full rounded-xl border border-white/10 bg-[#111c30] px-4 py-3 text-sm text-white outline-none focus:border-teal-500"
                        >
                            <option value="" disabled>Choose Transporter</option>

                            {transporters.map(transporter => (
                                <option
                                    key={transporter.transporter_id}
                                    value={transporter.transporter_id}
                                >
                                    {transporter.company_name || transporter.owner_name || transporter.transporter_name || transporter.transporter_id}
                                </option>
                            ))}
                        </select>

                        {transporters.length === 0 && (
                            <p className="mt-2 text-xs text-amber-400">
                                No active transporters available.
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-white/10 p-5">
                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-white/5 disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={() => onAssign(Number(amount))}
                        disabled={loading || !selectedTransporter || !Number.isFinite(Number(amount)) || Number(amount) <= 0}
                        className="flex items-center gap-2 rounded-lg bg-teal-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-teal-400 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Truck size={15} />
                        {loading ? "Assigning..." : "Assign Transporter"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AssignTransporterModal;

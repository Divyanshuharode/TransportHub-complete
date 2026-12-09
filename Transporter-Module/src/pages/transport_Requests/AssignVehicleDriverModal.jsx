
import { useState } from "react";
import { X, Truck, UserRound, CheckCircle } from "lucide-react";

const AssignVehicleDriverModal = ({
    request,
    vehicles = [],
    drivers = [],
    loading,
    assigning,
    onClose,
    onConfirm
}) => {
    const [vehicleId, setVehicleId] = useState("");
    const [driverId, setDriverId] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!vehicleId || !driverId) return;

        onConfirm(vehicleId, driverId);
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] shadow-2xl">

                <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                    <div>
                        <h2 className="text-lg font-bold text-white">
                            Accept Booking
                        </h2>
                        <p className="mt-1 text-xs text-slate-400">
                            {request.booking_number}
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        disabled={assigning}
                        className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white disabled:opacity-40"
                    >
                        <X size={20} />
                    </button>
                </div>

                {loading ? (
                    <div className="p-10 text-center text-sm text-slate-400">
                        Loading available vehicles and drivers...
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-5 p-6">

                        <div>
                            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
                                <Truck size={17} className="text-teal-400" />
                                Select Vehicle
                            </label>

                            <select
                                value={vehicleId}
                                onChange={(e) => setVehicleId(e.target.value)}
                                required
                                disabled={!vehicles.length || assigning}
                                className="w-full rounded-lg border border-white/10 bg-[#111d2e] px-4 py-3 text-sm text-white outline-none focus:border-teal-500"
                            >
                                <option value="">Choose Vehicle</option>

                                {vehicles.map(vehicle => (
                                    <option
                                        key={vehicle.vehicle_id}
                                        value={vehicle.vehicle_id}
                                    >
                                        {vehicle.vehicle_number} - {vehicle.vehicle_type} ({vehicle.capacity})
                                    </option>
                                ))}
                            </select>

                            {!vehicles.length && (
                                <p className="mt-2 text-xs text-rose-400">
                                    No approved and available vehicles found.
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-300">
                                <UserRound size={17} className="text-teal-400" />
                                Select Driver
                            </label>

                            <select
                                value={driverId}
                                onChange={(e) => setDriverId(e.target.value)}
                                required
                                disabled={!drivers.length || assigning}
                                className="w-full rounded-lg border border-white/10 bg-[#111d2e] px-4 py-3 text-sm text-white outline-none focus:border-teal-500"
                            >
                                <option value="">Choose Driver</option>

                                {drivers.map(driver => (
                                    <option
                                        key={driver.driver_id}
                                        value={driver.driver_id}
                                    >
                                        {driver.driver_name} - {driver.mobile_number}
                                    </option>
                                ))}
                            </select>

                            {!drivers.length && (
                                <p className="mt-2 text-xs text-rose-400">
                                    No available drivers found.
                                </p>
                            )}
                        </div>

                        <div className="flex justify-end gap-3 border-t border-white/10 pt-5">
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={assigning}
                                className="rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-white/5 disabled:opacity-40"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={!vehicleId || !driverId || assigning || !vehicles.length || !drivers.length}
                                className="flex items-center gap-2 rounded-lg bg-teal-500 px-5 py-2 text-sm font-semibold text-white hover:bg-teal-400 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <CheckCircle size={16} />
                                {assigning ? "Processing..." : "Confirm Accept"}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default AssignVehicleDriverModal;


import { Package, Clock, Truck, CheckCircle } from "lucide-react";

function BookingStats({ bookings = [] }) {
    const stats = [
        {
            title: "Total Bookings",
            value: bookings.length,
            icon: Package,
            color: "teal"
        },
        {
            title: "Pending",
            value: bookings.filter(item => item.status === "PENDING" || item.status === "ASSIGNED").length,
            icon: Clock,
            color: "amber"
        },
        {
            title: "In Transit",
            value: bookings.filter(item => item.status === "IN_TRANSIT").length,
            icon: Truck,
            color: "blue"
        },
        {
            title: "Completed",
            value: bookings.filter(item => item.status === "DELIVERED").length,
            icon: CheckCircle,
            color: "emerald"
        }
    ];

    const colorStyles = {
        teal: "bg-teal-500/10 text-teal-400 border-teal-500/20",
        amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
        blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
    };

    return (
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => {
                const Icon = item.icon;

                return (
                    <div key={item.title} className="rounded-2xl border border-white/5 bg-[#0a1020] p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium text-slate-400">
                                    {item.title}
                                </p>
                                <h3 className="mt-2 text-2xl font-bold text-white">
                                    {item.value}
                                </h3>
                            </div>

                            <div className={`rounded-xl border p-3 ${colorStyles[item.color]}`}>
                                <Icon size={20} />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default BookingStats;

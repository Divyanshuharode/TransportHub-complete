
import { ClipboardList, Truck, CheckCircle, Clock } from "lucide-react";

const BookingStats = ({ bookings = [] }) => {
    const stats = [
        {
            title: "Total Bookings",
            count: bookings.length,
            icon: ClipboardList,
            tone: "slate"
        },
        {
            title: "Confirmed",
            count: bookings.filter(b => b.booking_status === "ACCEPTED").length,
            icon: CheckCircle,
            tone: "emerald"
        },
        {
            title: "In Transit",
            count: bookings.filter(b => b.booking_status === "IN_TRANSIT").length,
            icon: Truck,
            tone: "blue"
        },
        {
            title: "Delivered",
            count: bookings.filter(b => b.booking_status === "DELIVERED").length,
            icon: Clock,
            tone: "teal"
        }
    ];

    const themes = {
        slate: {
            border: "hover:border-slate-500/30",
            iconBg: "bg-slate-500/10 text-slate-300"
        },
        emerald: {
            border: "hover:border-emerald-500/30",
            iconBg: "bg-emerald-500/10 text-emerald-400"
        },
        blue: {
            border: "hover:border-blue-500/30",
            iconBg: "bg-blue-500/10 text-blue-400"
        },
        teal: {
            border: "hover:border-teal-500/30",
            iconBg: "bg-teal-500/10 text-teal-400"
        }
    };

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item, index) => {
                const Icon = item.icon;
                const theme = themes[item.tone];

                return (
                    <div
                        key={index}
                        className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:-translate-y-1 ${theme.border}`}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                    {item.title}
                                </p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">
                                    {item.count}
                                </h2>
                            </div>

                            <div className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/5 ${theme.iconBg}`}>
                                <Icon size={20} />
                            </div>
                        </div>

                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-white/5 blur-2xl group-hover:bg-white/10" />
                    </div>
                );
            })}
        </div>
    );
};

export default BookingStats;

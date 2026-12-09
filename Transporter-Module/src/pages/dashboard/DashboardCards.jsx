import { CalendarDays, Clock, MapPin, Car } from "lucide-react";

const cards = [
    { title: "Total Bookings", count: 120, tone: "slate", icon: CalendarDays },
    { title: "Pending Requests", count: 15, tone: "amber", icon: Clock },
    { title: "Active Trips", count: 8, tone: "blue", icon: MapPin },
    { title: "Available Vehicles", count: 12, tone: "emerald", icon: Car },
];

export default function DashboardCards() {
    // Map tones to specific dark glass + neon colors
    const themes = {
        slate: { border: "hover:border-slate-500/30", iconBg: "bg-slate-500/10 text-slate-300", blob: "bg-slate-500/10" },
        amber: { border: "hover:border-amber-500/30", iconBg: "bg-amber-500/10 text-amber-400", blob: "bg-amber-500/10" },
        blue: { border: "hover:border-blue-500/30", iconBg: "bg-blue-500/10 text-blue-400", blob: "bg-blue-500/10" },
        emerald: { border: "hover:border-emerald-500/30", iconBg: "bg-emerald-500/10 text-emerald-400", blob: "bg-emerald-500/10" },
    };

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((item) => {
                const theme = themes[item.tone];
                const Icon = item.icon;

                return (
                    <div
                        key={item.title}
                        className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all ${theme.border}`}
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

                            {/* Glowing Icon Box */}
                            <div className={`flex h-11 w-11 items-center justify-center rounded-xl border border-white/5 ${theme.iconBg}`}>
                                <Icon size={20} />
                            </div>
                        </div>

                        {/* Subtle corner blur blob */}
                        <div className={`pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full blur-2xl ${theme.blob}`} />
                    </div>
                );
            })}
        </div>
    );
}
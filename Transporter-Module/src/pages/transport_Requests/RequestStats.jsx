import { Truck, Clock, CheckCircle } from "lucide-react";

const RequestStats = ({ requests = [] }) => {
    const total = requests.length;
    const pending = requests.filter(r => r.assignment_status === "ASSIGNED").length;
    const accepted = requests.filter(r => r.assignment_status === "ACCEPTED").length;

    const stats = [
        {
            title: "Total Requests",
            value: total,
            icon: Truck,
            color: "slate"
        },
        {
            title: "Pending Requests",
            value: pending,
            icon: Clock,
            color: "amber"
        },
        {
            title: "Accepted Requests",
            value: accepted,
            icon: CheckCircle,
            color: "emerald"
        }
    ];

    return (
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((item, index) => {
                const Icon = item.icon;

                return (
                    <div
                        key={index}
                        className="relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-xl"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                    {item.title}
                                </p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">
                                    {item.value}
                                </h2>
                            </div>

                            <div className={`rounded-xl border p-3 ${item.color === "amber"
                                    ? "border-amber-500/20 bg-amber-500/10 text-amber-400"
                                    : item.color === "emerald"
                                        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                                        : "border-slate-500/20 bg-slate-500/10 text-slate-300"
                                }`}>
                                <Icon size={20} />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default RequestStats;
import { FileText, CheckCircle, Clock } from "lucide-react";

function VehicleCards() {
    const cards = [
        {
            title: "Total Documents",
            count: "04",
            desc: "Uploaded documents",
            icon: FileText,
            tone: "slate"
        },
        {
            title: "Verified Documents",
            count: "02",
            desc: "Successfully verified",
            icon: CheckCircle,
            tone: "emerald"
        },
        {
            title: "Pending Documents",
            count: "01",
            desc: "Awaiting verification",
            icon: Clock,
            tone: "amber"
        },
    ];

    // Theme mapping for dark glass + neon colors
    const themes = {
        slate: { border: "hover:border-slate-500/30", iconBg: "bg-slate-500/10 text-slate-300", blob: "bg-slate-500/10" },
        emerald: { border: "hover:border-emerald-500/30", iconBg: "bg-emerald-500/10 text-emerald-400", blob: "bg-emerald-500/10" },
        amber: { border: "hover:border-amber-500/30", iconBg: "bg-amber-500/10 text-amber-400", blob: "bg-amber-500/10" },
    };

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => {
                const theme = themes[card.tone];
                const Icon = card.icon;

                return (
                    <div
                        key={card.title}
                        className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all ${theme.border}`}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                    {card.title}
                                </p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">
                                    {card.count}
                                </h2>
                                <p className="mt-1 text-xs font-medium text-slate-500">
                                    {card.desc}
                                </p>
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

export default VehicleCards;
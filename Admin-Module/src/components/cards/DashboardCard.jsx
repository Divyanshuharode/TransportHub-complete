function DashboardCard({ title, value, icon, color }) {
    // Mapping light-theme colors to premium dark neon themes
    const getTheme = (colorClass) => {
        if (colorClass.includes("blue")) return { bg: "bg-blue-500/10", text: "text-blue-400", glow: "hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]", border: "group-hover:border-blue-500/30" };
        if (colorClass.includes("green")) return { bg: "bg-emerald-500/10", text: "text-emerald-400", glow: "hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]", border: "group-hover:border-emerald-500/30" };
        if (colorClass.includes("purple")) return { bg: "bg-violet-500/10", text: "text-violet-400", glow: "hover:shadow-[0_0_20px_rgba(139,92,246,0.2)]", border: "group-hover:border-violet-500/30" };
        if (colorClass.includes("yellow")) return { bg: "bg-amber-500/10", text: "text-amber-400", glow: "hover:shadow-[0_0_20px_rgba(245,158,11,0.2)]", border: "group-hover:border-amber-500/30" };
        // Default fallback
        return { bg: "bg-slate-500/10", text: "text-slate-400", glow: "hover:shadow-[0_0_20px_rgba(148,163,184,0.2)]", border: "group-hover:border-slate-500/30" };
    };

    const theme = getTheme(color);

    return (
        <div className={`group relative flex items-center justify-between overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${theme.glow} ${theme.border}`}>

            <div className="relative z-10">
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    {title}
                </h3>

                <h2 className="mt-2 text-3xl font-extrabold text-white">
                    {value}
                </h2>

                <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                    <span className="text-[10px]">↑</span> 2% <span className="text-slate-500 font-medium">from last month</span>
                </p>
            </div>

            {/* Neon Icon Wrapper */}
            <div className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-xl ${theme.bg} ${theme.text} border border-white/5 shadow-inner`}>
                <div className="text-xl">
                    {icon}
                </div>
            </div>

            {/* Subtle background gradient blob */}
            <div className={`pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full ${theme.bg} opacity-20 blur-2xl`} />
        </div>
    );
}

export default DashboardCard;
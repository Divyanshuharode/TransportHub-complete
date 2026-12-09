import { Users, UserCheck, UserX, FileCheck, Activity, Clock } from "lucide-react";

function TransporterCards({
    totalTransporter = 0,
    activeTransporter = 0,
    inactiveTransporter = 0,
    pendingProfiles = 0
}) {

    const pendingPercent = totalTransporter
        ? Math.round((pendingProfiles / totalTransporter) * 100)
        : 0;

    const cards = [
        {
            title: "Total Transporters",
            value: totalTransporter,
            icon: Users,
            color: "slate"
        },
        {
            title: "Active Transporters",
            value: activeTransporter,
            icon: UserCheck,
            color: "emerald"
        },
        {
            title: "Inactive Transporters",
            value: inactiveTransporter,
            icon: UserX,
            color: "blue"
        },
        {
            title: "Pending Profiles",
            value: pendingProfiles,
            icon: FileCheck,
            color: "amber"
        }
    ];

    return (
        <>
            {/* Stats Cards */}
            <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                {cards.map((card, index) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                        {card.title}
                                    </p>

                                    <h2 className="mt-2 text-3xl font-extrabold text-white">
                                        {card.value}
                                    </h2>
                                </div>

                                <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-300">
                                    <Icon size={20} />
                                </div>
                            </div>
                        </div>
                    );
                })}

            </div>


            {/* Bottom Cards */}
            <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">

                {/* Profile Approval */}
                {/* <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl">

                    <div className="mb-4 flex items-center gap-2">
                        <FileCheck size={16} className="text-teal-400" />
                        <h2 className="text-sm font-bold text-white">
                            Profile Verification
                        </h2>
                    </div>

                    <div className="mb-2 flex justify-between text-xs">
                        <span className="text-slate-400">
                            Awaiting Approval
                        </span>

                        <span className="font-bold text-amber-400">
                            {pendingProfiles}
                        </span>
                    </div>

                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                            className="h-full rounded-full bg-amber-500"
                            style={{ width: `${pendingPercent}%` }}
                        />
                    </div>

                    <p className="mt-3 text-xs text-slate-500">
                        {pendingPercent}% of registered transporters are awaiting review.
                    </p>

                </div> */}


                {/* Recent Activity */}
                {/* <div className="flex flex-col rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl">

                    <div className="mb-4 flex items-center gap-2">
                        <Clock size={16} className="text-blue-400" />
                        <h2 className="text-sm font-bold text-white">
                            Recent Activity
                        </h2>
                    </div>

                    <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.02] py-6 text-center">

                        <Activity size={22} className="mb-2 text-slate-500" />

                        <p className="text-xs font-medium text-slate-400">
                            No recent activity
                        </p>

                    </div>

                </div> */}

            </div>
        </>
    );
}

export default TransporterCards;
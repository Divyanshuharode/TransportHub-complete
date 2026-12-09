import { PackageOpen, Sparkles, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

function ModulePlaceholder({ title, description }) {
    return (
        <div className="relative min-h-full overflow-hidden bg-[#070a13] p-4 sm:p-6 lg:p-8">

            {/* Background Ambient Glow */}
            <div className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-teal-500/5 blur-[120px]" />

            <div className="relative z-10">

                {/* Header */}
                <div className="mb-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-400 flex items-center gap-1.5">
                        <Sparkles size={12} /> Operations
                    </p>
                    <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white">{title}</h1>
                </div>

                {/* Placeholder Card */}
                <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#0a0f1c]/80 px-6 text-center shadow-2xl backdrop-blur-xl">

                    {/* Icon with Glow */}
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-teal-500/20 bg-teal-500/10 text-teal-400 shadow-[0_0_30px_rgba(20,184,166,0.2)]">
                        <PackageOpen size={28} />
                    </div>

                    {/* Text Content */}
                    <h2 className="mt-6 text-xl font-bold text-white">
                        {title} module is coming soon
                    </h2>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                        {description}
                    </p>

                    {/* Decorative dotted line */}
                    <div className="mt-8 flex items-center gap-2 text-slate-600">
                        <div className="h-px w-12 bg-white/10" />
                        <div className="h-1.5 w-1.5 rounded-full bg-teal-500/50" />
                        <div className="h-px w-12 bg-white/10" />
                    </div>

                    {/* Back Button */}
                    <Link
                        to="/transporter"
                        className="mt-6 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-300 transition-all hover:border-teal-500/50 hover:bg-teal-500/10 hover:text-teal-400"
                    >
                        <ArrowLeft size={16} />
                        Back to Dashboard
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default ModulePlaceholder;
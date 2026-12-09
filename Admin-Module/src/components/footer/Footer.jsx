import { Shield, FileText, LifeBuoy } from "lucide-react";

function Footer() {
    return (
        <footer className="mt-auto border-t border-white/5 bg-[#070a13] px-4 py-5 sm:px-6">
            <div className="flex flex-col items-center justify-between gap-4 text-xs font-medium text-slate-500 md:flex-row">

                {/* Copyright */}
                <p className="flex items-center gap-2">
                    © {new Date().getFullYear()} Transport Hub. All rights reserved.
                </p>

                {/* Links */}
                <div className="flex items-center gap-6">
                    <button className="group flex items-center gap-1.5 transition-colors hover:text-teal-400">
                        <Shield size={14} className="text-slate-600 transition-colors group-hover:text-teal-400" />
                        Privacy Policy
                    </button>

                    <button className="group flex items-center gap-1.5 transition-colors hover:text-teal-400">
                        <FileText size={14} className="text-slate-600 transition-colors group-hover:text-teal-400" />
                        Terms & Conditions
                    </button>

                    <button className="group flex items-center gap-1.5 transition-colors hover:text-teal-400">
                        <LifeBuoy size={14} className="text-slate-600 transition-colors group-hover:text-teal-400" />
                        Help & Support
                    </button>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
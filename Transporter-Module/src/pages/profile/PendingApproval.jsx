
import { Clock, ShieldCheck, FileCheck } from "lucide-react";

const PendingApproval = () => {

    return (

        <div className="flex min-h-[70vh] items-center justify-center">

            <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0a0f1c] p-8 text-center">

                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-amber-500/20 bg-amber-500/10">

                    <Clock size={36} className="text-amber-400" />

                </div>

                <h1 className="text-2xl font-bold text-white">
                    Profile Under Review
                </h1>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                    Your profile and documents have been submitted successfully.
                    Our admin team is reviewing your information.
                </p>

                <div className="mt-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">

                    <div className="flex items-center justify-center gap-2 text-sm font-semibold text-amber-400">
                        <FileCheck size={17} />
                        Verification Pending
                    </div>

                    <p className="mt-2 text-xs text-slate-500">
                        You will get access to the dashboard after approval.
                    </p>

                </div>

                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
                    <ShieldCheck size={15} />
                    Your documents are securely submitted.
                </div>

            </div>

        </div>
    );
};

export default PendingApproval;

import { useFormik } from "formik";
import * as Yup from "yup";
import { ShieldPlus, X } from "lucide-react";

function RoleAddModal({ open, setOpen, rname, setrname, addRole }) {
    const formik = useFormik({
        initialValues: { rname: rname || "" },
        enableReinitialize: true,
        validationSchema: Yup.object({
            rname: Yup.string().required("Role name is required").min(3, "Minimum 3 characters required").max(50, "Maximum 50 characters allowed"),
        }),
        onSubmit: (values) => {
            setrname(values.rname.trim());
            addRole();
        },
    });

    if (!open) return null;

    return (
        // Dark Backdrop with Blur
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050810]/80 p-4 backdrop-blur-sm">

            {/* Modal Container - Premium Dark Glass */}
            <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c] shadow-2xl">

                {/* Top Accent Glow Line */}
                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-transparent opacity-80" />

                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/5 px-6 py-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                            <ShieldPlus size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white tracking-tight">Add New Role</h2>
                            <p className="text-xs text-slate-400 mt-0.5">Create a new access level.</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setOpen(false)}
                        className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={formik.handleSubmit} className="p-6">
                    <div>
                        <label className="mb-2 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                            Role Name
                        </label>
                        <input
                            name="rname"
                            placeholder="Ex- Manager"
                            value={formik.values.rname}
                            onChange={(e) => { formik.handleChange(e); setrname(e.target.value); }}
                            onBlur={formik.handleBlur}
                            className={`w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-slate-600 
                                ${formik.touched.rname && formik.errors.rname
                                    ? "border-red-500/50 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                                    : "border-white/10 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                                }`}
                        />
                        {formik.touched.rname && formik.errors.rname && (
                            <p className="mt-2 text-xs font-medium text-red-400 flex items-center gap-1">
                                <span className="h-1 w-1 rounded-full bg-red-400" />
                                {formik.errors.rname}
                            </p>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            className="rounded-xl border border-white/10 bg-transparent px-5 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_15px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 hover:shadow-[0_0_25px_rgba(20,184,166,0.5)]"
                        >
                            Save Role
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default RoleAddModal;
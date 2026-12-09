import { useFormik } from "formik";
import * as Yup from "yup";
import { User, Mail, Lock, UserPlus, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function Register() {
    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            password: ""
        },

        validationSchema: Yup.object({
            name: Yup.string().required("Name is required"),

            email: Yup.string().email("Invalid email").required("Email is required"),

            password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required")
        }),

        onSubmit: (values) => {
            console.log(values);
        }
    });

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070a13] p-4 font-sans">

            {/* Background Ambient Glows */}
            <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-teal-500/10 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

            {/* Grid Pattern Background */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

            {/* Card Container */}
            <div className="relative z-10 w-full max-w-md">

                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">

                    {/* Top Accent Line */}
                    <div className="h-1 w-full bg-gradient-to-r from-teal-500 via-blue-500 to-transparent opacity-80" />

                    <div className="p-8">
                        {/* Header */}
                        <div className="mb-8 text-center">
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-teal-500/20 bg-teal-500/10 text-teal-400 shadow-[0_0_20px_rgba(20,184,166,0.2)]">
                                <UserPlus size={26} />
                            </div>
                            <h2 className="text-2xl font-extrabold tracking-tight text-white">Create an account</h2>
                            <p className="mt-2 text-sm text-slate-400">Join TransportHub to manage your logistics.</p>
                        </div>

                        {/* Form */}
                        <form onSubmit={formik.handleSubmit} className="space-y-5">

                            {/* Name Field */}
                            <div>
                                <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                    Full Name
                                </label>
                                <div className="relative group">
                                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Enter your name"
                                        value={formik.values.name}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`w-full rounded-xl border bg-white/5 py-3 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 
                                            ${formik.touched.name && formik.errors.name
                                                ? "border-red-500/50 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                                                : "border-white/10 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                                            }`}
                                    />
                                </div>
                                {formik.touched.name && formik.errors.name && (
                                    <p className="mt-1.5 text-xs font-medium text-red-400">
                                        {formik.errors.name}
                                    </p>
                                )}
                            </div>

                            {/* Email Field */}
                            <div>
                                <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                    Email Address
                                </label>
                                <div className="relative group">
                                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formik.values.email}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`w-full rounded-xl border bg-white/5 py-3 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 
                                            ${formik.touched.email && formik.errors.email
                                                ? "border-red-500/50 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                                                : "border-white/10 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                                            }`}
                                    />
                                </div>
                                {formik.touched.email && formik.errors.email && (
                                    <p className="mt-1.5 text-xs font-medium text-red-400">
                                        {formik.errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Password Field */}
                            <div>
                                <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                    Password
                                </label>
                                <div className="relative group">
                                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="Create a password"
                                        value={formik.values.password}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`w-full rounded-xl border bg-white/5 py-3 pl-10 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 
                                            ${formik.touched.password && formik.errors.password
                                                ? "border-red-500/50 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                                                : "border-white/10 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                                            }`}
                                    />
                                </div>
                                {formik.touched.password && formik.errors.password && (
                                    <p className="mt-1.5 text-xs font-medium text-red-400">
                                        {formik.errors.password}
                                    </p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-500 py-3.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 hover:shadow-[0_0_30px_rgba(20,184,166,0.5)]"
                            >
                                Create Account
                                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                            </button>
                        </form>

                        {/* Footer */}
                        <p className="mt-6 text-center text-sm text-slate-400">
                            Already have an account?{" "}
                            <Link to="/login" className="font-semibold text-teal-400 transition-colors hover:text-teal-300">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
import { useNavigate, Link } from 'react-router-dom';
import { useState } from "react";
import { registerTransporter } from "../../services/auth.service";
import Swal from 'sweetalert2';
import { User, Mail, Phone, Lock, UserPlus, ArrowRight, ShieldCheck, Zap, Box } from "lucide-react";

function TransporterRegister() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        transporter_name: "",
        email: "",
        mobile_number: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const result = await registerTransporter(form);

            if (result.data.success === true) {
                await Swal.fire({
                    icon: "success",
                    title: "Registration Successful",
                    text: "You can now access your account.",
                    timer: 2000,
                    confirmButtonText: "Login to account",
                    background: "#0a0f1c",
                    color: "#fff",
                    confirmButtonColor: "#14b8a6",
                });
                navigate("/login");
            } else {
                await Swal.fire({
                    icon: "error",
                    title: "Oops! Something went wrong",
                    text: "Please try again",
                    timer: 2000,
                    confirmButtonText: "Ok",
                    background: "#0a0f1c",
                    color: "#fff",
                    confirmButtonColor: "#14b8a6",
                });
            }
        } catch (error) {
            console.log(error);
            await Swal.fire({
                icon: "error",
                title: "Error",
                text: error.response?.data?.message || "Something went wrong",
                confirmButtonText: "Ok",
                background: "#0a0f1c",
                color: "#fff",
                confirmButtonColor: "#14b8a6",
            });
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070a13] p-4 font-sans">

            {/* Background Ambient Glows */}
            <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-teal-500/10 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[120px]" />

            {/* Grid Pattern Background */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

            {/* Main Container */}
            <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl lg:grid-cols-2">

                {/* Left Side (Info Panel) */}
                <div className="relative hidden flex-col justify-between overflow-hidden border-r border-white/5 bg-gradient-to-br from-[#0d1425] via-[#0a0f1c] to-[#050810] p-10 text-white lg:flex">

                    {/* Inner Glow */}
                    <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-teal-500/10 blur-[80px]" />

                    <div className="relative z-10">
                        <div className="mb-14 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-blue-600 shadow-[0_0_20px_rgba(20,184,166,0.3)]">
                                <Box size={24} className="text-white" />
                            </div>
                            <span className="text-xl font-bold tracking-tight">TransportHub</span>
                        </div>

                        <p className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-teal-400">
                            <ShieldCheck size={12} /> Transport Partner
                        </p>
                        <h1 className="max-w-sm text-4xl font-extrabold leading-tight tracking-tight">
                            Join the network. Grow your business.
                        </h1>
                        <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
                            Create your account to list your vehicles, manage drivers, and start accepting bookings today.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center gap-2 text-xs font-semibold text-slate-500">
                        <Zap size={14} className="text-teal-400" /> Secure access for your team
                    </div>
                </div>

                {/* Right Side (Form) */}
                <div className="p-7 sm:p-10 lg:p-12">

                    <div className="mb-9 lg:hidden">
                        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-blue-600 text-lg font-bold text-white shadow-[0_0_20px_rgba(20,184,166,0.3)]">
                            <Box size={24} />
                        </div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-teal-400">TransportHub Transporter</p>
                    </div>

                    <p className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-teal-400 mb-3">
                        Get Started
                    </p>
                    <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-white">Create account</h2>
                    <p className="mt-2 text-sm text-slate-400">Enter your details to register as a transporter.</p>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-4">

                        {/* Transporter Name */}
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                Transporter Name
                            </label>
                            <div className="relative group">
                                <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                <input
                                    type="text"
                                    name="transporter_name"
                                    value={form.transporter_name}
                                    onChange={handleChange}
                                    placeholder="Enter name"
                                    required
                                    className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                Email Address
                            </label>
                            <div className="relative group">
                                <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="abc@gmail.com"
                                    required
                                    className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                                />
                            </div>
                        </div>

                        {/* Mobile Number */}
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                Mobile Number
                            </label>
                            <div className="relative group">
                                <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                <input
                                    type="tel"
                                    name="mobile_number"
                                    value={form.mobile_number}
                                    onChange={handleChange}
                                    placeholder="Enter mobile number"
                                    required
                                    className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                Password
                            </label>
                            <div className="relative group">
                                <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                <input
                                    type="password"
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Create a password"
                                    required
                                    className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-600 focus:border-teal-500/50 focus:bg-white/10 focus:shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-500 py-3.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 hover:shadow-[0_0_30px_rgba(20,184,166,0.5)]"
                        >
                            <UserPlus size={18} className="transition-transform group-hover:scale-110" />
                            Register Account
                        </button>
                    </form>

                    <p className="mt-8 text-center text-sm text-slate-400">
                        Already have an account?{" "}
                        <Link to="/login" className="font-semibold text-teal-400 transition-colors hover:text-teal-300">
                            Sign in here
                        </Link>
                    </p>

                    <p className="mt-8 text-center text-xs text-slate-500">© 2026 TransportHub</p>
                </div>
            </div>
        </div>
    );
}

export default TransporterRegister;
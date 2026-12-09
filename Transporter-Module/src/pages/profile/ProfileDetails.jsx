import { useEffect, useState } from "react";
import {
    User, Building2, MapPin, Phone, Mail, FileText, ShieldCheck,
    Edit, CheckCircle2, XCircle, Clock, UserCheck, Briefcase
} from "lucide-react";

import { getProfileService } from "../../services/profile.service";
import ProfileSaveForm from "./ProfileSaveForm";

// 🔥 Status Badge Helper
const getStatusBadge = (status) => {
    switch (status) {
        case "APPROVED": return { color: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400", icon: CheckCircle2 };
        case "REJECTED": return { color: "border-rose-500/30 bg-rose-500/10 text-rose-400", icon: XCircle };
        default: return { color: "border-amber-500/30 bg-amber-500/10 text-amber-400", icon: Clock };
    }
};

// 🔥 Document Preview Component
const DocumentPreview = ({ title, url }) => {
    const [error, setError] = useState(false);
    const isPdf = url?.toLowerCase().includes(".pdf") || url?.toLowerCase().includes("format=pdf");

    if (!url) return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-4 h-32">
            <FileText size={24} className="text-slate-500 mb-2" />
            <p className="text-xs font-bold text-slate-400">{title}</p>
            <p className="text-[10px] text-slate-500 mt-1">Not submitted</p>
        </div>
    );

    return (
        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 flex flex-col h-32">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-300">
                <FileText size={14} className="text-teal-400" /> {title}
            </p>
            <div className="flex-1 flex items-center justify-center overflow-hidden">
                {isPdf ? (
                    <a href={url} target="_blank" rel="noreferrer" className="flex w-full h-full items-center justify-center rounded-md border border-teal-500/20 bg-teal-500/10 text-xs font-bold text-teal-400 hover:bg-teal-500/20 transition-all">
                        Open PDF
                    </a>
                ) : error ? (
                    <div className="flex w-full h-full items-center justify-center rounded-md bg-black/30 text-xs text-rose-400">Error loading</div>
                ) : (
                    <a href={url} target="_blank" rel="noreferrer" className="w-full h-full block">
                        <img src={url} alt={title} onError={() => setError(true)} className="h-full w-full rounded-md bg-black/30 object-contain" />
                    </a>
                )}
            </div>
        </div>
    );
};

const ProfileDetails = () => {
    const [profile, setProfile] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        getProfileService()
            .then((res) => setProfile(res.data.data))
            .catch((error) => console.log(error));
    }, []);

    if (!profile) {
        return (
            <div className="flex h-screen items-center justify-center bg-[#070a13]">
                <div className="flex flex-col items-center gap-3">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-500 border-t-transparent" />
                    <p className="text-sm text-slate-400">Loading profile...</p>
                </div>
            </div>
        );
    }

    if (isEditing) {
        return (
            <ProfileSaveForm
                isEdit={true}
                initialData={profile}
                isRejected={profile.profile_status === "REJECTED"}
                onCancel={() => setIsEditing(false)}
            />
        );
    }

    const StatusIcon = getStatusBadge(profile.profile_status).icon;

    return (
        <div className="relative min-h-full overflow-hidden bg-[#070a13] p-4 sm:p-6 lg:p-8">
            <div className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-teal-500/5 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-6xl space-y-6">

                {/* Header & Status */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-white">
                            <UserCheck size={24} className="text-teal-400" /> My Profile
                        </h1>
                        <p className="mt-1 text-sm text-slate-400">Manage your transporter profile information.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold ${getStatusBadge(profile.profile_status).color}`}>
                            <StatusIcon size={14} />
                            {profile.profile_status || "PENDING"}
                        </span>
                        <button
                            onClick={() => setIsEditing(true)}
                            className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400"
                        >
                            <Edit size={16} className="transition-transform group-hover:scale-110" />
                            Edit Profile
                        </button>
                    </div>
                </div>

                {/* Profile Summary Card */}
                <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
                    <div className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-white/10 bg-slate-800">
                        {profile.profile_image ? (
                            <img src={profile.profile_image} alt="Profile" className="h-full w-full object-cover object-top" />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center text-slate-500"><User size={48} /></div>
                        )}
                    </div>
                    <div className="flex-1 text-center sm:text-left space-y-1.5">
                        <h2 className="text-2xl font-bold text-white">{profile.owner_name}</h2>
                        <p className="flex items-center justify-center sm:justify-start gap-2 text-sm text-teal-400">
                            <Building2 size={16} /> {profile.company_name}
                        </p>
                        <p className="flex items-center justify-center sm:justify-start gap-2 text-xs text-slate-400">
                            <MapPin size={14} /> {profile.city}, {profile.state}
                        </p>
                    </div>
                    <div className="hidden sm:flex flex-col gap-2 text-xs text-slate-400">
                        <p className="flex items-center gap-2"><Mail size={14} /> {profile.email}</p>
                        <p className="flex items-center gap-2"><Phone size={14} /> {profile.mobile_number}</p>
                    </div>
                </div>

                {/* Main Details Grid */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                    {/* Left Column: Basic Info */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Personal & Company Details */}
                        <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-6 shadow-2xl backdrop-blur-xl">
                            <h3 className="mb-5 flex items-center gap-2 text-sm font-bold text-teal-400 border-b border-white/5 pb-2">
                                <Briefcase size={16} /> Personal & Company Details
                            </h3>
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Owner Name</p>
                                    <p className="text-sm font-semibold text-white">{profile.owner_name}</p>
                                </div>
                                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Company Name</p>
                                    <p className="text-sm font-semibold text-white">{profile.company_name}</p>
                                </div>
                                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Email Address</p>
                                    <p className="text-sm font-semibold text-white">{profile.email}</p>
                                </div>
                                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Mobile Number</p>
                                    <p className="text-sm font-semibold text-white">{profile.mobile_number}</p>
                                </div>
                            </div>
                        </div>

                        {/* Address Details */}
                        <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-6 shadow-2xl backdrop-blur-xl">
                            <h3 className="mb-5 flex items-center gap-2 text-sm font-bold text-teal-400 border-b border-white/5 pb-2">
                                <MapPin size={16} /> Business Address
                            </h3>
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div className="sm:col-span-2 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Full Address</p>
                                    <p className="text-sm font-semibold text-white">{profile.address}</p>
                                </div>
                                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Landmark</p>
                                    <p className="text-sm font-semibold text-white">{profile.landmark || "—"}</p>
                                </div>
                                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">City</p>
                                    <p className="text-sm font-semibold text-white">{profile.city}</p>
                                </div>
                                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">State</p>
                                    <p className="text-sm font-semibold text-white">{profile.state}</p>
                                </div>
                                <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Pincode</p>
                                    <p className="text-sm font-semibold text-white">{profile.pincode}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Documents */}
                    <div className="space-y-6">

                        {/* Verification Documents */}
                        <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-6 shadow-2xl backdrop-blur-xl">
                            <h3 className="mb-5 flex items-center gap-2 text-sm font-bold text-teal-400 border-b border-white/5 pb-2">
                                <FileText size={16} /> Documents
                            </h3>
                            <div className="space-y-4">
                                <DocumentPreview title="Aadhaar Card" url={profile.aadhar_image} />
                                <DocumentPreview title="PAN Card" url={profile.pancard_image} />
                            </div>
                        </div>

                        {/* Rejection Reason (if any) */}
                        {profile.profile_status === "REJECTED" && (
                            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-rose-400 mb-1">Rejection Reason</p>
                                <p className="text-xs text-rose-200">{profile.profile_rejection_reason || "No reason provided."}</p>
                            </div>
                        )}

                        {/* Status Card */}
                        <div className="rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-6 shadow-2xl backdrop-blur-xl">
                            <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-teal-400 border-b border-white/5 pb-2">
                                <ShieldCheck size={16} /> Verification Status
                            </h3>
                            <div className="flex flex-col gap-3">
                                <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] p-3">
                                    <span className="text-xs text-slate-400">Profile Status</span>
                                    <span className={`text-xs font-bold ${getStatusBadge(profile.profile_status).color.replace('border-', 'text-').split(' ')[2]}`}>
                                        {profile.profile_status}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] p-3">
                                    <span className="text-xs text-slate-400">Documents</span>
                                    <span className="text-xs font-bold text-white">{profile.aadhar_image && profile.pancard_image ? "Uploaded" : "Pending"}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileDetails;
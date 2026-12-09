import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { saveProfileService, updateProfileService } from "../../services/profile.service";
import {
    Building2, User, MapPin, UploadCloud, Image as ImageIcon,
    FileText, ShieldCheck, Save, CheckCircle2, XCircle
} from "lucide-react";

// 🔥 Reusable Toast
const showToast = (icon, title) => {
    Swal.fire({
        toast: true, position: "top-end", icon, title,
        showConfirmButton: false, timer: 3000, background: "#0a0f1c", color: "#fff"
    });
};

const ProfileSaveForm = ({ isEdit = false, initialData = {}, isRejected = false, onCancel }) => {

    const [formData, setFormData] = useState({
        company_name: "",
        owner_name: "",
        address: "",
        landmark: "",
        city: "",
        state: "",
        pincode: ""
    });

    const [files, setFiles] = useState({
        profile_image: null,
        aadhar_image: null,
        pancard_image: null
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isEdit && initialData) {
            setFormData({
                company_name: initialData.company_name || "",
                owner_name: initialData.owner_name || "",
                address: initialData.address || "",
                landmark: initialData.landmark || "",
                city: initialData.city || "",
                state: initialData.state || "",
                pincode: initialData.pincode || ""
            });
        }
    }, [isEdit, initialData]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setFiles({ ...files, [e.target.name]: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isEdit && (!files.profile_image || !files.aadhar_image || !files.pancard_image)) {
            return showToast("warning", "All documents are required for new profile");
        }

        const data = new FormData();
        Object.entries(formData).forEach(([key, value]) => data.append(key, value));

        if (files.profile_image) data.append("profile_image", files.profile_image);
        if (files.aadhar_image) data.append("aadhar_image", files.aadhar_image);
        if (files.pancard_image) data.append("pancard_image", files.pancard_image);

        try {
            setLoading(true);
            let res;

            if (isEdit || isRejected) {
                res = await updateProfileService(data);
            } else {
                res = await saveProfileService(data);
            }

            if (res.data.success) {
                await Swal.fire({
                    icon: "success", title: "Success", text: res.data.message,
                    background: "#0a0f1c", color: "#fff", confirmButtonColor: "#14b8a6"
                });
                window.location.reload();
            }
        } catch (error) {
            console.log(error);
            Swal.fire({
                icon: "error", title: "Oops...", text: error.response?.data?.message || "Something went wrong",
                background: "#0a0f1c", color: "#fff", confirmButtonColor: "#14b8a6"
            });
        } finally {
            setLoading(false);
        }
    };

    // 🔥 Enhanced File Upload Box with Preview
    const FileUploadBox = ({ label, name, accept, icon: Icon }) => {
        const selectedFile = files[name];
        const isImage = selectedFile?.type.startsWith("image/");

        return (
            <div>
                <label className="mb-2 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    {label}
                </label>
                <div className={`relative flex flex-col items-center justify-center rounded-xl border border-dashed p-4 text-center transition-all ${selectedFile ? "border-emerald-500/50 bg-emerald-500/5" : "border-white/10 bg-white/[0.02] hover:border-teal-500/50"
                    }`}>

                    {selectedFile && isImage ? (
                        <img src={URL.createObjectURL(selectedFile)} alt="preview" className="h-16 w-16 object-cover rounded-md mb-2 border border-white/10" />
                    ) : (
                        <div className={`mb-2 flex h-10 w-10 items-center justify-center rounded-lg ${selectedFile ? "bg-emerald-500/10 text-emerald-400" : "bg-teal-500/10 text-teal-400"}`}>
                            {selectedFile ? <CheckCircle2 size={20} /> : <Icon size={18} />}
                        </div>
                    )}

                    <p className={`text-xs font-semibold truncate max-w-[150px] ${selectedFile ? "text-emerald-400" : "text-white"}`}>
                        {selectedFile ? selectedFile.name : "Click to upload"}
                    </p>

                    <p className="mt-1 text-[10px] text-slate-500">
                        {selectedFile ? "File selected" : "JPG, PNG or PDF (Max 5MB)"}
                    </p>

                    <input
                        type="file"
                        name={name}
                        accept={accept}
                        onChange={handleFileChange}
                        className="absolute inset-0 cursor-pointer opacity-0"
                    />
                </div>
            </div>
        );
    };

    return (
        <div className="mx-auto max-w-4xl space-y-6">

            {/* Header */}
            <div>
                <h2 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-white">
                    <ShieldCheck size={24} className="text-teal-400" />
                    {isEdit ? "Update Transporter Profile" : "Transporter Profile"}
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                    {isEdit ? "Update your profile information and documents." : "Complete your profile and upload the required documents."}
                </p>
            </div>

            {/* Rejected Alert */}
            {isRejected && (
                <div className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4">
                    <XCircle size={20} className="mt-0.5 text-rose-400" />
                    <div>
                        <h3 className="text-sm font-bold text-rose-400">Profile Rejected</h3>
                        <p className="mt-1 text-xs text-rose-300/80">
                            Your previous profile was rejected. Please update your details and resubmit.
                        </p>
                    </div>
                </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-6 shadow-2xl backdrop-blur-xl">

                {/* 1. Personal & Company Details */}
                <div>
                    <h3 className="mb-4 flex items-center gap-2 border-b border-white/5 pb-2 text-sm font-bold text-teal-400">
                        <User size={16} /> Personal & Company Details
                    </h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">Owner Name</label>
                            <div className="relative group">
                                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                <input type="text" name="owner_name" value={formData.owner_name} onChange={handleChange} required className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all focus:border-teal-500/50 focus:bg-white/10" />
                            </div>
                        </div>
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">Company Name</label>
                            <div className="relative group">
                                <Building2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                <input type="text" name="company_name" value={formData.company_name} onChange={handleChange} required className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all focus:border-teal-500/50 focus:bg-white/10" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Business Address */}
                <div>
                    <h3 className="mb-4 flex items-center gap-2 border-b border-white/5 pb-2 text-sm font-bold text-teal-400">
                        <MapPin size={16} /> Business Address
                    </h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">Full Address</label>
                            <div className="relative group">
                                <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-teal-400" />
                                <input type="text" name="address" value={formData.address} onChange={handleChange} required className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition-all focus:border-teal-500/50 focus:bg-white/10" />
                            </div>
                        </div>
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">Landmark</label>
                            <input type="text" name="landmark" value={formData.landmark} onChange={handleChange} className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 px-4 text-sm text-white outline-none transition-all focus:border-teal-500/50 focus:bg-white/10" />
                        </div>
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">City</label>
                            <input type="text" name="city" value={formData.city} onChange={handleChange} required className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 px-4 text-sm text-white outline-none transition-all focus:border-teal-500/50 focus:bg-white/10" />
                        </div>
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">State</label>
                            <input type="text" name="state" value={formData.state} onChange={handleChange} required className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 px-4 text-sm text-white outline-none transition-all focus:border-teal-500/50 focus:bg-white/10" />
                        </div>
                        <div>
                            <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-slate-400">Pincode</label>
                            <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} required className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 px-4 text-sm text-white outline-none transition-all focus:border-teal-500/50 focus:bg-white/10" />
                        </div>
                    </div>
                </div>

                {/* 3. Upload Documents */}
                <div>
                    <h3 className="mb-4 flex items-center gap-2 border-b border-white/5 pb-2 text-sm font-bold text-teal-400">
                        <UploadCloud size={16} /> Upload Documents
                    </h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <FileUploadBox label="Profile Image" name="profile_image" accept="image/*" icon={ImageIcon} />
                        <FileUploadBox label="Aadhaar Card" name="aadhar_image" accept="image/*,.pdf" icon={FileText} />
                        <FileUploadBox label="PAN Card" name="pancard_image" accept="image/*,.pdf" icon={FileText} />
                    </div>
                    {isEdit && (
                        <p className="mt-3 text-xs text-slate-500">
                            Leave a document empty if you don't want to change it. Existing document will remain unchanged.
                        </p>
                    )}
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 border-t border-white/5 pt-4">
                    {isEdit && (
                        <button type="button" onClick={onCancel} className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white">
                            Cancel
                        </button>
                    )}
                    <button type="submit" disabled={loading} className="group flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 disabled:opacity-50">
                        <Save size={16} className="transition-transform group-hover:scale-110" />
                        {loading ? "Submitting..." : isEdit ? "Update Profile" : isRejected ? "Resubmit Profile" : "Save Profile"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProfileSaveForm;
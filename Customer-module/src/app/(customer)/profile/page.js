"use client";

import { useEffect, useState } from "react";
import { customerApi } from "@/lib/api";
import { useCustomerStore } from "@/store/customer.store";

export default function Profile() {
    const customer = useCustomerStore(s => s.customer);
    const setProfileImage = useCustomerStore(s => s.setProfileImage);

    const [form, setForm] = useState({
        customer_name: "",
        mobile_number: "",
        address: "",
        city: "",
        state: "",
        pincode: ""
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(customer?.profile_image || "");
    const [msg, setMsg] = useState("");
    const [msgType, setMsgType] = useState("success"); // 'success' or 'error'
    const [busy, setBusy] = useState(false);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        customerApi.profile()
            .then(r => {
                const d = r.data || {};
                setForm({
                    customer_name: d.customer_name || "",
                    mobile_number: d.mobile_number || "",
                    address: d.address_line || d.address || "",
                    city: d.profile_city || d.city || "",
                    state: d.state || "",
                    pincode: d.pincode || ""
                });

                if (d.profile_image) {
                    setPreview(d.profile_image);
                    setProfileImage(d.profile_image);
                }
            })
            .catch(e => {
                setMsg(e.message);
                setMsgType("error");
            });
    }, [setProfileImage]);

    const change = e => setForm({ ...form, [e.target.name]: e.target.value });

    const selectImage = e => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setMsg("Please select a valid image.");
            setMsgType("error");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setMsg("Image size must be less than 2MB.");
            setMsgType("error");
            return;
        }

        setImage(file);
        setPreview(URL.createObjectURL(file));
        setMsg("");
    };

    const uploadImage = async () => {
        if (!image) {
            setMsg("Please select an image first.");
            setMsgType("error");
            return;
        }

        setUploading(true);
        setMsg("");

        try {
            const data = new FormData();
            data.append("profile_image", image);

            const r = await customerApi.uploadProfileImage(data);
            const profileImage = r.data?.profile_image || r.profile_image;

            if (!profileImage) {
                throw new Error("Image uploaded, but image URL was not returned by API.");
            }

            setPreview(profileImage);
            setProfileImage(profileImage);
            setImage(null);
            setMsg("Profile picture updated successfully.");
            setMsgType("success");
        } catch (e) {
            setMsg(e.message);
            setMsgType("error");
        } finally {
            setUploading(false);
        }
    };

    const save = async e => {
        e.preventDefault();
        setBusy(true);
        setMsg("");

        try {
            await customerApi.updateProfile(form);
            setMsg("Profile updated successfully.");
            setMsgType("success");
        } catch (e) {
            setMsg(e.message);
            setMsgType("error");
        } finally {
            setBusy(false);
        }
    };

    const initials = customer?.customer_name?.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() || "C";

    return (
        <>
            <style>{`
                .profile-hero {
                    background: linear-gradient(135deg, #0c2634, #087e78);
                    border-radius: 20px;
                    padding: 32px;
                    color: white;
                    display: flex;
                    align-items: center;
                    gap: 24px;
                    margin-bottom: 24px;
                    position: relative;
                    overflow: hidden;
                }
                .profile-hero::before {
                    content: "";
                    position: absolute;
                    top: -50%;
                    right: -10%;
                    width: 300px;
                    height: 300px;
                    background: rgba(255,255,255,0.05);
                    border-radius: 50%;
                }
                .profile-avatar-large {
                    width: 100px;
                    height: 100px;
                    border-radius: 50%;
                    overflow: hidden;
                    background: rgba(255,255,255,0.15);
                    display: grid;
                    place-items: center;
                    font-size: 32px;
                    font-weight: 800;
                    flex-shrink: 0;
                    border: 3px solid rgba(255,255,255,0.3);
                }
                .profile-avatar-large img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                .profile-info h2 {
                    margin: 0 0 4px;
                    font-size: 24px;
                    font-weight: 800;
                }
                .profile-info p {
                    margin: 0;
                    font-size: 14px;
                    color: #b2e3df;
                }
                .profile-card {
                    background: #fff;
                    border: 1px solid #e6ebef;
                    border-radius: 16px;
                    padding: 28px;
                    margin-bottom: 20px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.03);
                }
                .section-title-profile {
                    font-size: 16px;
                    font-weight: 800;
                    color: #1a2b33;
                    margin: 0 0 20px;
                    padding-bottom: 12px;
                    border-bottom: 1px solid #eef2f4;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .avatar-edit-row {
                    display: flex;
                    align-items: center;
                    gap: 24px;
                    flex-wrap: wrap;
                }
                .avatar-preview {
                    width: 80px;
                    height: 80px;
                    border-radius: 50%;
                    overflow: hidden;
                    background: linear-gradient(135deg, #087e78, #4dd8c8);
                    display: grid;
                    place-items: center;
                    color: #fff;
                    font-size: 24px;
                    font-weight: 800;
                    flex-shrink: 0;
                }
                .avatar-preview img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                .file-upload-wrapper {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    flex-wrap: wrap;
                }
                .file-input-custom {
                    position: relative;
                    overflow: hidden;
                    display: inline-block;
                }
                .file-input-custom input[type=file] {
                    font-size: 100px;
                    position: absolute;
                    left: 0;
                    top: 0;
                    opacity: 0;
                    cursor: pointer;
                }
                .file-input-btn {
                    background: #f0f4f8;
                    border: 1px dashed #b0c4d1;
                    color: #475467;
                    padding: 10px 16px;
                    border-radius: 9px;
                    font-size: 13px;
                    font-weight: 600;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                }
                .form-grid-profile {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 20px;
                }
                .span-2 {
                    grid-column: 1 / -1;
                }
                .field label {
                    font-size: 13px;
                    font-weight: 700;
                    color: #475467;
                    margin-bottom: 6px;
                    display: block;
                }
                .field input, .field textarea {
                    width: 100%;
                    padding: 11px 14px;
                    border: 1px solid #d0d5dd;
                    border-radius: 9px;
                    font-size: 14px;
                    transition: 0.2s;
                }
                .field input:focus, .field textarea:focus {
                    border-color: #087e78;
                    box-shadow: 0 0 0 3px rgba(8,126,120,0.1);
                    outline: none;
                }
                .field input[readonly] {
                    background: #f8fafc;
                    color: #7a8a94;
                    cursor: not-allowed;
                }
                .msg-alert {
                    padding: 14px 18px;
                    border-radius: 10px;
                    font-size: 14px;
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 20px;
                    animation: slideDown 0.3s ease;
                }
                .msg-alert.success {
                    background: #e7f6ed;
                    color: #2f855a;
                    border: 1px solid #bbf7d0;
                }
                .msg-alert.error {
                    background: #feeceb;
                    color: #b42318;
                    border: 1px solid #fecaca;
                }
                @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @media (max-width: 600px) {
                    .profile-hero { padding: 24px; flex-direction: column; text-align: center; }
                    .avatar-edit-row { flex-direction: column; align-items: flex-start; }
                }
            `}</style>

            {/* Page Header */}
            <div className="page-head" style={{ marginBottom: 20 }}>
                <div>
                    <div className="eyebrow">ACCOUNT</div>
                    <h1 style={{ fontSize: 28, margin: "4px 0 8px", fontWeight: 800 }}>My Profile</h1>
                    <p className="muted" style={{ margin: 0 }}>Manage your customer account information.</p>
                </div>
            </div>

            {/* Hero Banner */}
            <div className="profile-hero">
                <div className="profile-avatar-large">
                    {preview ? <img src={preview} alt="Profile" /> : initials}
                </div>
                <div className="profile-info">
                    <h2>{form.customer_name || "Customer"}</h2>
                    <p>{customer?.email}</p>
                    <p style={{ marginTop: 4, fontSize: 12, opacity: 0.7 }}>Customer since {new Date().getFullYear()}</p>
                </div>
            </div>

            {/* Alerts */}
            {msg && (
                <div className={`msg-alert ${msgType}`}>
                    <span>{msgType === "success" ? "✓" : "⚠️"}</span>
                    {msg}
                </div>
            )}

            {/* Profile Picture Card */}
            <div className="profile-card">
                <h3 className="section-title-profile">🖼️ Profile Picture</h3>
                <div className="avatar-edit-row">
                    <div className="avatar-preview">
                        {preview ? (
                            <img src={preview} alt="Profile preview" />
                        ) : (
                            initials
                        )}
                    </div>
                    <div>
                        <div className="file-upload-wrapper">
                            <div className="file-input-custom">
                                <span className="file-input-btn">📁 Choose Image</span>
                                <input type="file" accept="image/*" onChange={selectImage} />
                            </div>
                            <button
                                type="button"
                                className="btn"
                                disabled={!image || uploading}
                                onClick={uploadImage}
                                style={{ padding: "10px 20px" }}
                            >
                                {uploading ? "Uploading..." : "Upload Picture"}
                            </button>
                        </div>
                        <p style={{ fontSize: 12, color: "#7a8a94", marginTop: 8, marginBottom: 0 }}>
                            JPG, PNG or GIF. Max size 2MB.
                        </p>
                    </div>
                </div>
            </div>

            {/* Profile Info Form */}
            <form className="profile-card" onSubmit={save}>
                <h3 className="section-title-profile">👤 Personal Information</h3>
                <div className="form-grid-profile">
                    <div className="field">
                        <label>Customer Name</label>
                        <input name="customer_name" required value={form.customer_name} onChange={change} />
                    </div>

                    <div className="field">
                        <label>Email Address</label>
                        <input readOnly value={customer?.email || ""} />
                    </div>

                    <div className="field">
                        <label>Mobile Number</label>
                        <input name="mobile_number" value={form.mobile_number} onChange={change} />
                    </div>

                    <div className="field">
                        <label>City</label>
                        <input name="city" value={form.city} onChange={change} />
                    </div>

                    <div className="field">
                        <label>State</label>
                        <input name="state" value={form.state} onChange={change} />
                    </div>

                    <div className="field">
                        <label>Pincode</label>
                        <input name="pincode" value={form.pincode} onChange={change} />
                    </div>

                    <div className="field span-2">
                        <label>Address</label>
                        <textarea name="address" rows="3" value={form.address} onChange={change} />
                    </div>
                </div>

                <div style={{ marginTop: 24, display: "flex", justifyContent: "flex-end" }}>
                    <button className="btn" disabled={busy} style={{ padding: "12px 28px" }}>
                        {busy ? "Saving..." : "Save Changes →"}
                    </button>
                </div>
            </form>
        </>
    );
}
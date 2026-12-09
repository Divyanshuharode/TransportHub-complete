import api from "./api";

export const saveProfileService = (formData) => { return api.post("/api/saveprofile", formData) };

export const getProfileService = () => { return api.get("/api/getprofile") };

export const getProfileStatusService = () => { return api.get("/api/transporter/profile-status") };

export const updateProfileService = (formData) => {
    return api.put("/api/updateprofile", formData);
};
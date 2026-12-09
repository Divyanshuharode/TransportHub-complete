
import api from "./api";

// Transporters
export const getTransportersApi = () => api.get("/api/allTransporter");

export const addTransporterApi = (data) => api.post("/api/addTransporter", data);

export const updateTransporterApi = (id, data) => api.put(`/api/updateTransporter/${id}`, data);

export const updateTransporterStatusApi = (id, data) => api.patch(`/api/updateTransporterStatus/${id}`, data);


// Transporter Stats
export const transporterStatsApi = () => api.get("/api/transporterStats");


// Profile Approval
export const getPendingTransporterProfilesApi = () => api.get("/api/pendingTransporterProfiles");

export const approveProfileApi = (id) => api.patch(`/api/approveProfile/${id}`);

export const rejectProfileApi = (id, data) => api.patch(`/api/rejectProfile/${id}`, data);


// Get Complete Transporter Profile
export const getTransporterProfileDetailsApi = (id) => api.get(`/api/transporterProfileDetails/${id}`);

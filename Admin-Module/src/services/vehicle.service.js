
import api from "./api";

export const getVehiclesApi = () => api.get("/api/vehicles");

export const getVehicleByIdApi = (id) => api.get(`/api/vehicles/${id}`);

export const addVehicleApi = (data) => api.post("/api/vehicles", data);

export const updateVehicleApi = (id, data) => api.put(`/api/vehicles/${id}`, data);

export const deleteVehicleApi = (id) => api.delete(`/api/vehicles/${id}`);

// ADMIN: Update vehicle status
export const updateVehicleStatusApi = (id, status) =>
    api.patch(`/api/vehicles/${id}/status`, { status });

// ADMIN: Approve / Reject vehicle
export const updateVehicleApprovalApi = (id, approval_status) =>
    api.patch(`/api/vehicles/${id}/approval`, { approval_status });
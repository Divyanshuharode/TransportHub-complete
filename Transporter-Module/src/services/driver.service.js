import api from "./api";

export const addDriverApi = (data) => api.post("/api/addDriver", data);
export const getDriversApi = (data) => api.post("/api/getDrivers", data);
export const updateDriverApi = (driver_id, data) => api.put(`/api/updateDriver/${driver_id}`, data);
export const deleteDriverApi = (driver_id, data) => api.delete(`/api/deleteDriver/${driver_id}`, { data });
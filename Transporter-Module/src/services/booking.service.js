import api from "./api";

export const getTransportRequestsApi = () => api.post("/api/transporter/transportRequests", {});

export const updateBookingRequestApi = (data) => api.patch("/api/transporter/updateBookingRequest", data);

export const getMyBookingsApi = () => api.get("/api/transporter/myBookings");

export const assignVehicleDriverApi = (data) => api.patch("/api/transporter/assignVehicleDriver", data);

export const updateBookingStatusApi = (data) => api.patch("/api/transporter/updateBookingStatus", data);

export const getAvailableVehiclesApi = () => api.get("/api/transporter/availableVehicles");

export const getAvailableDriversApi = () => api.get("/api/transporter/availableDrivers");

export const getRecentBookingsApi = () => api.get("/api/admin/recentBookings");
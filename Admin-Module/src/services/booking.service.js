
import api from "./api";

export const getBookingRequestsApi = () => api.get("/api/admin/bookingRequests");

export const getActiveTransportersApi = () => api.get("/api/admin/activeTransporters");

export const assignTransporterApi = (data) => api.post("/api/admin/assignTransporter", data);

export const getBookingHistoryApi = () => api.get("/api/admin/bookingHistory");

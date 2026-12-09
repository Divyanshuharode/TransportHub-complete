import api from "./api";


export const getDashboardStatsApi = () => api.get("/dashboardStats");

export const getRecentBookingsApi = () => api.get("/api/admin/recentBookings");
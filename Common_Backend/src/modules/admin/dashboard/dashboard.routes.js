const express = require("express");
const dashboardRouter = express.Router();

const { getDashboardStats, getRecentBookings } = require("./dashboard.controller");
const { adminAuthMiddleware } = require("../../../middleware/adminAuthMiddleware")

dashboardRouter.get("/dashboardStats", getDashboardStats);

dashboardRouter.get("/api/admin/recentBookings", adminAuthMiddleware, getRecentBookings);

module.exports = dashboardRouter;

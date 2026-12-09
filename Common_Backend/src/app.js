const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const app = express();

app.use(express.json());
app.use(cookieParser());
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:3000"
];
app.use(cors({
    origin: allowedOrigins,
    credentials: true // req accept 
}));

const errorMiddleware = require("./middleware/errorMiddleware");
// const { adminAuthMiddleware } = require("./middleware/adminAuthMiddleware");
// admin all Api
const roleRoutes = require("./modules/admin/roles/role.routes");
const roleAssignRoutes = require("./modules/admin/roles/roleAssign.routes");
const userRoutes = require("./modules/admin/users/user.routes");
const adminAuthRoutes = require("./modules/admin/auth/auth.routes");
const dashboardRouter = require("./modules/admin/dashboard/dashboard.routes");
const customerRoutes = require("./modules/admin/customers/customer.routes");
const transporterRoutes = require("./modules/admin/transporters/transporter.routes");
const vehicleRoutes = require("./modules/admin/vehicles/vehicles.routes")
const adminBookingRoutes = require("./modules/admin/booking/booking.route");

app.use("/", adminAuthRoutes);
app.use("/", roleRoutes);
app.use("/", roleAssignRoutes);
app.use("/", userRoutes);
app.use("/", dashboardRouter);
app.use("/", customerRoutes);
app.use("/", transporterRoutes);
app.use("/", vehicleRoutes);
app.use("/", adminBookingRoutes);

// transporters all Api
// const { transporterAuthMiddleware } = require("./middleware/transporterAuthMiddleware")

const transporterAuthRoutes = require("./modules/transporter/auth/auth.routes");
const vehicleRoute = require("./modules/transporter/vehicles/vehicle.routes");
const driverRoute = require("./modules/transporter/drivers/driver.routes");
const transporterBookingRoutes = require("./modules/transporter/bookings/booking.routes");
const transProfileRoutes = require("./modules/transporter/profile/profile.routes")
const availableResourcesRoutes = require("./modules/transporter/availableResources/availableResources.routes");

app.use("/", transporterAuthRoutes);
app.use("/", vehicleRoute);
app.use("/", driverRoute);
app.use("/", transporterBookingRoutes);
app.use("/", transProfileRoutes)
app.use("/", availableResourcesRoutes);
const trackingRoutes = require("./modules/transporter/tracking/tracking.routes");
const transporterEarningsRoutes = require("./modules/transporter/earnings/earnings.routes");
app.use("/", trackingRoutes);
app.use("/", transporterEarningsRoutes);


// customers all Api --
const customerAuthRoutes = require("./modules/customer/auth/auth.routes");
const customerBookingRoutes = require("./modules/customer/bookings/booking.routes");
const customerProfileRoutes = require("./modules/customer/profile/profile.routes");
const customerContactRoutes = require("./modules/customer/contact/contact.routes");
const customerProfileRoute = require("./modules/customer/customerProfile/customerProfile.route");
const customerNotificationRoutes = require("./modules/customer/notifications/notification.routes");
const customerPaymentRoutes = require("./modules/customer/payments/payment.routes");

app.use("/", customerAuthRoutes);
app.use("/", customerBookingRoutes);
app.use("/", customerProfileRoutes);
app.use("/", customerContactRoutes);
app.use("/", customerProfileRoute);
app.use("/", customerNotificationRoutes);
app.use("/", customerPaymentRoutes);


app.use(errorMiddleware);

module.exports = app;

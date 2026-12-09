const express=require("express");
const router=express.Router();
const auth=require("../../../middleware/customerAuthMiddleware");
const {createBookingPayment,verifyBookingPayment}=require("./payment.controller");
router.post("/api/customer/bookings/:booking_id/payment/order",auth,createBookingPayment);
router.post("/api/customer/bookings/:booking_id/payment/verify",auth,verifyBookingPayment);
module.exports=router;

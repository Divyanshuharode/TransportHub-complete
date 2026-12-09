const express=require("express");
const router=express.Router();
const {transporterAuthMiddleware}=require("../../../middleware/transporterAuthMiddleware");
const {getTransporterEarnings}=require("./earnings.controller");
router.get("/api/transporter/earnings",transporterAuthMiddleware,getTransporterEarnings);
module.exports=router;

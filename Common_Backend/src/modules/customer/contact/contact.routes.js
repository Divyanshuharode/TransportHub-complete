const express=require("express");const {submitContact}=require("./contact.controller");const r=express.Router();r.post('/api/contact',submitContact);module.exports=r;

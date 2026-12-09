const crypto = require("crypto");
const { getPayableBookingModel, createPaymentRecordModel, completePaymentModel } = require("./payment.model");
const createBookingPayment = async (req,res,next) => {
 try {
  const keyId=process.env.RAZORPAY_KEY_ID, keySecret=process.env.RAZORPAY_KEY_SECRET;
  if(!keyId||!keySecret) return res.status(503).json({success:false,message:"Payment gateway is not configured"});
  const booking=await getPayableBookingModel(req.customerId,req.params.booking_id);
  if(!booking) return res.status(404).json({success:false,message:"Booking not found"});
  if(booking.payment_status==="PAID") return res.status(409).json({success:false,message:"This booking is already paid"});
  const amount=Math.round(Number(booking.total_amount)*100);
  if(!Number.isFinite(amount)||amount<=0) return res.status(400).json({success:false,message:"Booking amount is not available yet"});
  if(["CANCELLED","DELIVERED"].includes(booking.status)) return res.status(400).json({success:false,message:"This booking cannot be paid"});
  const response=await fetch("https://api.razorpay.com/v1/orders",{method:"POST",headers:{Authorization:"Basic "+Buffer.from(keyId+":"+keySecret).toString("base64"),"Content-Type":"application/json"},body:JSON.stringify({amount,currency:"INR",receipt:booking.booking_number,notes:{booking_id:booking.booking_id}})});
  const order=await response.json();
  if(!response.ok) return res.status(502).json({success:false,message:order.error?.description||"Unable to create payment order"});
  await createPaymentRecordModel(req.customerId,booking.booking_id,order.id,amount/100);
  return res.status(201).json({success:true,data:{order_id:order.id,amount:order.amount,currency:order.currency,key_id:keyId,booking_number:booking.booking_number}});
 } catch(e){next(e);}
};
const verifyBookingPayment = async (req,res,next) => {
 try {
  const {razorpay_order_id,razorpay_payment_id,razorpay_signature}=req.body;
  if(!razorpay_order_id||!razorpay_payment_id||!razorpay_signature) return res.status(400).json({success:false,message:"Payment verification fields are required"});
  const secret=process.env.RAZORPAY_KEY_SECRET;
  if(!secret) return res.status(503).json({success:false,message:"Payment gateway is not configured"});
  const expected=crypto.createHmac("sha256",secret).update(razorpay_order_id+"|"+razorpay_payment_id).digest("hex");
  const a=Buffer.from(expected),b=Buffer.from(razorpay_signature);
  if(a.length!==b.length||!crypto.timingSafeEqual(a,b)) return res.status(400).json({success:false,message:"Payment signature verification failed"});
  const gatewayResponse=await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(razorpay_payment_id)}`,{
   headers:{Authorization:"Basic "+Buffer.from(process.env.RAZORPAY_KEY_ID+":"+secret).toString("base64")}
  });
  const gatewayPayment=await gatewayResponse.json();
  if(!gatewayResponse.ok||gatewayPayment.order_id!==razorpay_order_id||gatewayPayment.status!=="captured")
   return res.status(400).json({success:false,message:"Payment is not captured or does not match this order"});
  const booking=await getPayableBookingModel(req.customerId,req.params.booking_id);
  if(!booking||Number(gatewayPayment.amount)!==Math.round(Number(booking.total_amount)*100))
   return res.status(400).json({success:false,message:"Paid amount does not match this booking"});
  await completePaymentModel(req.customerId,req.params.booking_id,razorpay_order_id,razorpay_payment_id,razorpay_signature);
  return res.status(200).json({success:true,message:"Payment verified successfully"});
 }catch(e){if(e.message==="Payment order not found or already processed")return res.status(409).json({success:false,message:e.message});next(e);}
};
module.exports={createBookingPayment,verifyBookingPayment};

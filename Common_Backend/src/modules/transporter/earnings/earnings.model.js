const connection=require("../../../config/db.config");
const getTransporterEarningsModel=async transporterId=>{
 const [summary]=await connection.promise().query(
  `SELECT COUNT(DISTINCT bp.payment_id) AS paid_bookings, COALESCE(SUM(bp.amount),0) AS gross_earnings
   FROM booking_payments bp
   JOIN booking_assignment ba ON ba.booking_id=bp.booking_id
   WHERE ba.transporter_id=? AND bp.payment_status='PAID'`,[transporterId]);
 const [rows]=await connection.promise().query(
  `SELECT b.booking_number,b.pickup_location,b.drop_location,bp.amount,bp.currency,bp.paid_at
   FROM booking_payments bp JOIN booking_assignment ba ON ba.booking_id=bp.booking_id
   JOIN bookings b ON b.booking_id=bp.booking_id
   WHERE ba.transporter_id=? AND bp.payment_status='PAID'
   ORDER BY bp.paid_at DESC LIMIT 100`,[transporterId]);
 return {summary:summary[0],payments:rows};
};
module.exports={getTransporterEarningsModel};

const connection = require("../../../config/db.config");
const generateUUID = require("../../../utility/uuid");
const getPayableBookingModel = async (customerId, bookingId) => {
 const [rows] = await connection.promise().query(
  "SELECT booking_id, booking_number, total_amount, status, payment_status FROM bookings WHERE booking_id = ? AND customer_id = ? LIMIT 1",
  [bookingId, customerId]);
 return rows[0] || null;
};
const createPaymentRecordModel = async (customerId, bookingId, orderId, amount) => {
 await connection.promise().query(
  `INSERT INTO booking_payments (payment_id, booking_id, customer_id, gateway_order_id, amount, currency, payment_status)
   VALUES (?, ?, ?, ?, ?, 'INR', 'CREATED')`,
  [generateUUID(), bookingId, customerId, orderId, amount]);
};
const completePaymentModel = async (customerId, bookingId, orderId, paymentId, signature) => {
 const [result] = await connection.promise().query(
  `UPDATE booking_payments SET gateway_payment_id = ?, gateway_signature = ?, payment_status = 'PAID', paid_at = CURRENT_TIMESTAMP
   WHERE customer_id = ? AND booking_id = ? AND gateway_order_id = ? AND payment_status = 'CREATED'`,
  [paymentId, signature, customerId, bookingId, orderId]);
 if (!result.affectedRows) throw new Error("Payment order not found or already processed");
 await connection.promise().query(
  "UPDATE bookings SET payment_status = 'PAID' WHERE booking_id = ? AND customer_id = ?",
  [bookingId, customerId]);
};
module.exports = { getPayableBookingModel, createPaymentRecordModel, completePaymentModel };

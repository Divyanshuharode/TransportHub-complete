-- Razorpay payment records for customer bookings
-- Run once on the existing database before starting the backend.
ALTER TABLE bookings ADD COLUMN payment_status ENUM('UNPAID','PAID','FAILED','REFUNDED') NOT NULL DEFAULT 'UNPAID';
CREATE TABLE IF NOT EXISTS booking_payments (
 payment_id CHAR(36) PRIMARY KEY,
 booking_id CHAR(36) NOT NULL,
 customer_id CHAR(36) NOT NULL,
 gateway_order_id VARCHAR(100) NOT NULL UNIQUE,
 gateway_payment_id VARCHAR(100) NULL UNIQUE,
 gateway_signature VARCHAR(255) NULL,
 amount DECIMAL(12,2) NOT NULL,
 currency CHAR(3) NOT NULL DEFAULT 'INR',
 payment_status ENUM('CREATED','PAID','FAILED','REFUNDED') NOT NULL DEFAULT 'CREATED',
 paid_at TIMESTAMP NULL,
 created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 INDEX idx_booking_payments_customer (customer_id, created_at),
 INDEX idx_booking_payments_booking (booking_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

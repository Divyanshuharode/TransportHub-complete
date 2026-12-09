-- TransportHub customer notifications and live booking tracking
CREATE TABLE IF NOT EXISTS customer_notifications (
    notification_id CHAR(36) PRIMARY KEY,
    customer_id CHAR(36) NOT NULL,
    booking_id CHAR(36) NULL,
    title VARCHAR(150) NOT NULL,
    message VARCHAR(500) NOT NULL,
    is_read TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_customer_notifications_customer_created (customer_id, created_at),
    INDEX idx_customer_notifications_booking (booking_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS booking_tracking (
    location_id CHAR(36) PRIMARY KEY,
    booking_id CHAR(36) NOT NULL,
    transporter_id CHAR(36) NOT NULL,
    latitude DECIMAL(10,7) NOT NULL,
    longitude DECIMAL(10,7) NOT NULL,
    speed DECIMAL(8,2) NULL,
    heading DECIMAL(6,2) NULL,
    recorded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_booking_tracking_latest (booking_id, recorded_at),
    INDEX idx_booking_tracking_transporter (transporter_id, recorded_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

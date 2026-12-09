# TransportHub: payment and live tracking setup

## Database migrations

Run the SQL files in `Common_Backend/database/migrations` against the same MySQL database used by the backend:

1. `2026-12-09-notifications-tracking.sql`
2. `2026-12-09-booking-payments.sql`

The payment migration adds `bookings.payment_status`; run it once. Back up the database before applying migrations.

## Razorpay

Add these server-only values to `Common_Backend/.env`:

```env
RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
```

Use Razorpay test credentials first. Never expose the secret in a frontend environment variable or commit it to Git. Admin assigns the final customer booking amount from Booking Requests; the customer can then pay that amount from Booking Details. The backend verifies the checkout signature and confirms that Razorpay reports a captured payment with the exact booking amount before marking the booking paid.

Payment checkout remains unavailable until valid Razorpay credentials are configured and the database migration is applied.

## Live GPS tracking

The transporter selects an in-transit booking and starts sharing. The browser asks for location permission; GPS updates are stored against that booking. Customers can view the latest coordinates on the booking tracking page, which refreshes periodically. Production deployments must use HTTPS for browser geolocation.

## Notifications

Customer notification endpoints are authenticated with the customer session. Customers can list their notifications and mark individual notifications as read. Booking creation, transporter assignment/acceptance/decline, shipment status changes, and cancellation create customer notifications.

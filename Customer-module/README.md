# TransportHub Customer Module

Customer-facing Next.js 16 application integrated with the customer APIs in the accompanying `Common_Backend` ZIP.

## Requirements
- Node.js 20.9 or newer
- MySQL 8+ (or compatible MariaDB)
- TransportHub backend running on port 5000

## Run the customer module
1. Extract `Customer-module` beside the other project modules.
2. Run `npm install` inside this folder.
3. Copy `.env.example` to `.env.local`.
4. Keep `NEXT_PUBLIC_API_URL=http://localhost:5000` for local backend.
5. Run `npm run dev` and open `http://localhost:3000`.

## Connected customer APIs
- `POST /api/registerCustomer`
- `POST /api/loginCustomer`
- `POST /api/customer/logout`
- `POST /api/customer/forgot-password`
- `POST /api/customer/reset-password`
- `POST /api/contact`
- `POST /api/createBooking`
- `GET/PUT /api/customer/profile`
- `GET/POST /api/customer/addresses`
- `PUT/DELETE /api/customer/addresses/:address_id`
- `GET /api/customer/bookings`
- `GET /api/customer/bookings/:booking_id`
- `PATCH /api/customer/bookings/:booking_id/cancel`
- `GET /api/customer/notifications`
- `PATCH /api/customer/notifications/:notification_id/read`

All protected endpoints use the HTTP-only `customerToken` cookie. Browser requests include credentials. The backend CORS allowlist includes `http://localhost:3000`.

## Database
Import your existing latest database dump first, then run `TransportHub_Customer_Only_Migration.sql` against `TransportHub_Complete`. **Back up the database before running the migration.** This migration only creates Customer-owned tables (`customer_profile`, `customer_address`, `customer_notifications`, `customer_password_resets`, `contact_messages`). It does not alter `customers`, `bookings`, booking history, Admin tables, or Transporter tables.

## Backend configuration
Copy `Common_Backend/.env.example` to `Common_Backend/.env` and set your local MySQL credentials, a long random `JWT_SECRET`, Cloudinary credentials, and Gmail App Password (`EMAIL_USER` / `EMAIL_PASS`) if you want registration and password-reset emails. Never commit `.env`.

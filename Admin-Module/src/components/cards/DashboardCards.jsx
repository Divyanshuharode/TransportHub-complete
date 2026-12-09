
import DashboardCard from "./DashboardCard";

import {
    Truck,
    Users,
    ClipboardList,
    IndianRupee,
} from "lucide-react";

function DashboardCards({
    transporterCount = 0,
    customerCount = 0,
    bookingCount = 0,
    totalRevenue = 0
}) {

    const revenue = Number(totalRevenue) || 0;

    const formatRevenue = (amount) => {
        if (amount >= 10000000) {
            return `₹${(amount / 10000000).toFixed(2)} CR`;
        }

        if (amount >= 100000) {
            return `₹${(amount / 100000).toFixed(2)} L`;
        }

        return `₹${amount.toLocaleString("en-IN")}`;
    };

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <DashboardCard
                title="Total Transporters"
                value={transporterCount}
                icon={<Truck />}
                color="bg-blue-100 text-blue-600"
            />

            <DashboardCard
                title="Total Customers"
                value={customerCount}
                icon={<Users />}
                color="bg-green-100 text-green-600"
            />

            <DashboardCard
                title="Total Bookings"
                value={bookingCount}
                icon={<ClipboardList />}
                color="bg-purple-100 text-purple-600"
            />

            <DashboardCard
                title="Total Revenue"
                value={formatRevenue(revenue)}
                icon={<IndianRupee />}
                color="bg-yellow-100 text-yellow-600"
            />

        </div>
    );
}

export default DashboardCards;

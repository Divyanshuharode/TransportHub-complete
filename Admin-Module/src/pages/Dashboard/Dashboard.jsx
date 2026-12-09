
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Truck,
    Activity,
    ShieldCheck,
    Zap,
    RefreshCw,
    Box
} from "lucide-react";
import DataTable from "react-data-table-component";

import DashboardCards from "../../components/cards/DashboardCards";
import BookingChart from "./BookingChart";
import BookingStatus from "./BookingStatus";

import {
    getDashboardStatsApi,
    getRecentBookingsApi
} from "../../services/dashboard.service";

function Dashboard() {
    const [dashboardStats, setDashboardStats] = useState({
        totalTransporters: 0,
        totalCustomers: 0,
        totalBookings: 0,
        totalRevenue: 0
    });

    const [recentBookings, setRecentBookings] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        getDashboardStats();
        getRecentBookings();
    }, []);

    // Dashboard Cards API
    const getDashboardStats = async () => {
        try {
            const response = await getDashboardStatsApi();
            setDashboardStats(response.data.data);
        } catch (err) {
            console.log("Dashboard Stats Error:", err);
        }
    };

    // Recent Bookings API
    const getRecentBookings = async () => {
        try {
            setLoading(true);

            const response = await getRecentBookingsApi();
            setRecentBookings(response.data.data || []);

        } catch (err) {
            console.log("Recent Bookings Error:", err);
        } finally {
            setLoading(false);
        }
    };

    // Recent Bookings Columns
    const columns = [
        {
            name: "BOOKING ID",
            selector: row => row.booking_number,
            sortable: true,
            minWidth: "160px",
            cell: row => (
                <span className="font-bold text-teal-400">
                    {row.booking_number}
                </span>
            )
        },
        {
            name: "CUSTOMER",
            selector: row => row.customer_name,
            sortable: true,
            minWidth: "170px",
            cell: row => (
                <div>
                    <p className="font-semibold text-slate-200">
                        {row.customer_name}
                    </p>
                    <p className="text-xs text-slate-500">
                        {row.customer_mobile}
                    </p>
                </div>
            )
        },
        {
            name: "ROUTE",
            selector: row => row.pickup_location,
            minWidth: "230px",
            cell: row => (
                <div className="py-2">
                    <p className="text-slate-200">
                        {row.pickup_location}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                        ↓ {row.drop_location}
                    </p>
                </div>
            )
        },
        {
            name: "AMOUNT",
            selector: row => Number(row.total_amount),
            sortable: true,
            minWidth: "120px",
            cell: row => (
                <span className="font-semibold text-slate-200">
                    ₹{Number(row.total_amount).toLocaleString("en-IN")}
                </span>
            )
        },
        {
            name: "DATE",
            selector: row => row.created_at,
            sortable: true,
            minWidth: "120px",
            cell: row => (
                <span className="text-slate-400">
                    {new Date(row.created_at).toLocaleDateString("en-IN")}
                </span>
            )
        },
        {
            name: "STATUS",
            selector: row => row.booking_status,
            sortable: true,
            minWidth: "130px",
            cell: row => {
                const colors = {
                    PENDING: "bg-amber-500/10 text-amber-400 border-amber-500/20",
                    ASSIGNED: "bg-blue-500/10 text-blue-400 border-blue-500/20",
                    ACCEPTED: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
                    IN_TRANSIT: "bg-purple-500/10 text-purple-400 border-purple-500/20",
                    DELIVERED: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
                    CANCELLED: "bg-red-500/10 text-red-400 border-red-500/20"
                };

                return (
                    <span className={`rounded-full border px-3 py-1 text-[10px] font-bold ${colors[row.booking_status] || "bg-slate-500/10 text-slate-400 border-slate-500/20"}`}>
                        {row.booking_status?.replace("_", " ")}
                    </span>
                );
            }
        }
    ];

    // DataTable Dark Theme
    const customStyles = {
        table: {
            style: {
                backgroundColor: "transparent"
            }
        },
        headRow: {
            style: {
                backgroundColor: "#050810",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                minHeight: "48px"
            }
        },
        headCells: {
            style: {
                color: "#64748b",
                fontSize: "10px",
                fontWeight: "800",
                letterSpacing: "1px",
                paddingLeft: "20px",
                paddingRight: "20px"
            }
        },
        rows: {
            style: {
                backgroundColor: "transparent",
                color: "#cbd5e1",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                minHeight: "65px"
            },
            highlightOnHoverStyle: {
                backgroundColor: "rgba(20,184,166,0.05)",
                outline: "none"
            }
        },
        cells: {
            style: {
                paddingLeft: "20px",
                paddingRight: "20px"
            }
        }
    };

    return (
        <div className="relative min-h-full bg-[#070a13] p-4 sm:p-6 lg:p-8 overflow-hidden">

            {/* Ambient Background Glow */}
            <div className="pointer-events-none absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />
            <div className="pointer-events-none absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 blur-[120px] rounded-full" />

            <div className="relative z-10">

                {/* Hero Banner */}
                <div className="mb-6 relative flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-[#0a0f1c] via-[#0d1425] to-[#0a0f1c] px-5 py-6 shadow-2xl sm:px-6">

                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 via-blue-500 to-transparent opacity-50" />

                    <div className="relative z-10">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-400 flex items-center gap-1.5">
                            <ShieldCheck size={12} />
                            TransportHub · Admin
                        </p>

                        <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
                            Welcome back, Admin
                            <Zap size={20} className="text-teal-400 fill-teal-400/20" />
                        </h1>

                        <p className="mt-2 text-sm text-slate-400 max-w-lg">
                            Manage bookings, customers, and transport partners from one central command.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center gap-4">
                        <div className="hidden h-12 w-12 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-teal-400 shadow-inner sm:flex">
                            <Truck size={22} />
                        </div>

                        <Link
                            to="/admin/bookings"
                            className="group flex items-center gap-2 rounded-xl bg-teal-500 px-4 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.4)] transition-all hover:bg-teal-400 hover:shadow-[0_0_30px_rgba(20,184,166,0.6)]"
                        >
                            View Bookings
                            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>

                {/* Dashboard Cards */}
                <div className="mt-6">
                    <DashboardCards
                        transporterCount={dashboardStats.totalTransporters}
                        customerCount={dashboardStats.totalCustomers}
                        bookingCount={dashboardStats.totalBookings}
                        totalRevenue={dashboardStats.totalRevenue}
                    />
                </div>

                {/* Charts Section */}
                <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-5">

                    <div className="xl:col-span-3 rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                <Activity size={18} className="text-teal-400" />
                                Booking Analytics
                            </h2>
                        </div>

                        <div className="h-full">
                            <BookingChart />
                        </div>
                    </div>

                    <div className="xl:col-span-2 rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-white">
                                Booking Status
                            </h2>
                        </div>

                        <div>
                            <BookingStatus />
                        </div>
                    </div>
                </div>

                {/* Recent Bookings Table */}
                <div className="mt-6 overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">

                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 px-6 py-5">

                        <div>
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                <Activity size={18} className="text-teal-400" />
                                Recent Bookings
                            </h2>

                            <p className="mt-1 text-xs text-slate-400">
                                Latest 5 transport bookings
                            </p>
                        </div>

                        <div className="flex items-center gap-4">

                            <button
                                onClick={getRecentBookings}
                                disabled={loading}
                                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/10 disabled:opacity-50"
                            >
                                <RefreshCw
                                    size={14}
                                    className={loading ? "animate-spin" : ""}
                                />
                                Refresh
                            </button>

                            <Link
                                to="/admin/bookings"
                                className="group flex items-center gap-1 text-sm font-semibold text-teal-400 transition-colors hover:text-teal-300"
                            >
                                View all bookings
                                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>
                    </div>

                    <DataTable
                        columns={columns}
                        data={recentBookings}
                        progressPending={loading}
                        progressComponent={
                            <p className="py-12 text-sm text-slate-400">
                                Loading bookings...
                            </p>
                        }
                        customStyles={customStyles}
                        noDataComponent={
                            <div className="flex flex-col items-center gap-3 py-12">
                                <Box size={30} className="text-slate-500" />
                                <p className="font-semibold text-slate-300">
                                    No recent bookings
                                </p>
                                <p className="text-xs text-slate-500">
                                    Latest booking data will appear here.
                                </p>
                            </div>
                        }
                        responsive
                        highlightOnHover
                        pagination={false}
                    />
                </div>

            </div>
        </div>
    );
}

export default Dashboard;

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
    { month: "Jan", bookings: 45 },
    { month: "Feb", bookings: 32 },
    { month: "Mar", bookings: 55 },
    { month: "Apr", bookings: 64 },
    { month: "May", bookings: 45 },
    { month: "Jun", bookings: 12 },
    { month: "July", bookings: 29 },
    { month: "aug", bookings: 22 },
    { month: "sep", bookings: 44 },
    { month: "oct", bookings: 86 },
    { month: "nov", bookings: 0 },
    { month: "dec", bookings: 0 },
];

function BookingChart() {
    return (
        // Container is now transparent so it blends with the Dashboard's glass wrapper
        <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    {/* Dark Grid Lines */}
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />

                    {/* Dark X & Y Axis Text */}
                    <XAxis
                        dataKey="month"
                        stroke="#64748b"
                        tick={{ fill: "#94a3b8", fontSize: 11 }}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        stroke="#64748b"
                        tick={{ fill: "#94a3b8", fontSize: 11 }}
                        tickLine={false}
                        axisLine={false}
                    />

                    {/* Dark Glassmorphism Tooltip */}
                    <Tooltip
                        contentStyle={{
                            backgroundColor: "#0a0f1c",
                            borderColor: "#ffffff10",
                            borderRadius: "12px",
                            color: "#fff",
                            boxShadow: "0 10px 25px rgba(0,0,0,0.5)"
                        }}
                        itemStyle={{ color: "#14b8a6" }}
                    />

                    {/* Neon Glowing Line */}
                    <Line
                        type="monotone"
                        dataKey="bookings"
                        stroke="#14b8a6"
                        strokeWidth={3}
                        dot={{ fill: "#0a0f1c", stroke: "#14b8a6", strokeWidth: 2, r: 4 }}
                        activeDot={{ fill: "#14b8a6", stroke: "#0a0f1c", strokeWidth: 2, r: 6 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}

export default BookingChart;
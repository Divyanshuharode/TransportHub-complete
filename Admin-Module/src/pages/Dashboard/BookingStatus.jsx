import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const data = [
    { name: "Completed", value: 10 },
    { name: "Pending", value: 4 },
    { name: "In Transit", value: 7 },
    { name: "Cancelled", value: 1 },
];

// Colors for each bar to give a vibrant look
const COLORS = ["#10b981", "#f59e0b", "#3b82f6", "#ef4444"];

function BookingStatus() {
    return (
        // Container is now transparent so it blends with the Dashboard's glass wrapper
        <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    layout="vertical"
                    margin={{ top: 4, right: 12, left: 4, bottom: 4 }}
                >
                    {/* Dark Grid Lines */}
                    <CartesianGrid stroke="#ffffff10" horizontal={false} />

                    {/* Dark X & Y Axis Text */}
                    <XAxis
                        type="number"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#64748b", fontSize: 11 }}
                    />
                    <YAxis
                        dataKey="name"
                        type="category"
                        axisLine={false}
                        tickLine={false}
                        width={82}
                        tick={{ fill: "#94a3b8", fontSize: 11, fontWeight: 500 }}
                    />

                    {/* Dark Glassmorphism Tooltip */}
                    <Tooltip
                        cursor={{ fill: "#ffffff05" }}
                        contentStyle={{
                            backgroundColor: "#0a0f1c",
                            border: "1px solid #ffffff10",
                            borderRadius: "12px",
                            boxShadow: "0 10px 25px rgba(0,0,0,0.5)"
                        }}
                        itemStyle={{ color: "#fff" }}
                    />

                    {/* Rounded Bars with dynamic colors */}
                    <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={20}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

export default BookingStatus;
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    BarChart,
    Bar,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from "recharts";

function Dashboard() {

    const [orders, setOrders] = useState([]);
    const [filter, setFilter] = useState("daily");

    // 🔄 FETCH ORDERS
    const fetchOrders = () => {

        fetch("http://localhost/cafe-api/orders/order_get.php")
            .then(res => res.json())
            .then(res => {

                console.log("ORDERS:", res);

                if (res.success) {
                    setOrders(res.data);
                } else {
                    console.error(res.message);
                }
            })
            .catch(err => console.log(err));
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // 📅 FILTER DATA
    const getFilteredOrders = () => {

        const now = new Date();

        return orders.filter((o) => {

            const orderDate = new Date(o.Order_date);

            // DAILY
            if (filter === "daily") {

                return (
                    orderDate.toDateString() ===
                    now.toDateString()
                );
            }

            // WEEKLY
            if (filter === "weekly") {

                const diff =
                    (now - orderDate) /
                    (1000 * 60 * 60 * 24);

                return diff <= 7;
            }

            // MONTHLY
            if (filter === "monthly") {

                return (
                    orderDate.getMonth() === now.getMonth() &&
                    orderDate.getFullYear() === now.getFullYear()
                );
            }

            // YEARLY
            if (filter === "yearly") {

                return (
                    orderDate.getFullYear() ===
                    now.getFullYear()
                );
            }

            return true;
        });
    };

    const filteredOrders = getFilteredOrders();

    // 💰 TOTAL REVENUE
    const totalRevenue = filteredOrders.reduce(
        (sum, order) =>
            sum + Number(order.Total_amount),
        0
    );

    // 📦 TOTAL ORDERS
    const totalOrders = filteredOrders.length;

    // 👥 UNIQUE CUSTOMERS
    const totalCustomers =
        new Set(
            filteredOrders.map(
                (o) => o.Customer_ID
            )
        ).size;

    // 📈 CHART DATA
    const chartData = filteredOrders.reduce(
        (acc, order) => {

            const date =
                new Date(order.Order_date)
                    .toLocaleDateString();

            const found =
                acc.find((d) => d.date === date);

            if (found) {

                found.revenue +=
                    Number(order.Total_amount);

                found.orders += 1;

            } else {

                acc.push({
                    date,
                    revenue:
                        Number(order.Total_amount),
                    orders: 1
                });
            }

            return acc;

        }, []
    );

    // 🥧 STATUS PIE DATA
    const statusData = [
        {
            name: "Completed",
            value: filteredOrders.filter(
                (o) =>
                    o.Order_status === "Completed"
            ).length
        },
        {
            name: "Pending",
            value: filteredOrders.filter(
                (o) =>
                    o.Order_status === "Pending"
            ).length
        },
        {
            name: "Cancelled",
            value: filteredOrders.filter(
                (o) =>
                    o.Order_status === "Cancelled"
            ).length
        }
    ];

    return (
        <Layout>

            {/* TITLE */}
            <h1 className="text-3xl font-bold mb-6 p-6 text-emerald-400">
                Dashboard 📊
            </h1>

            {/* FILTER BUTTONS */}
            <div className="flex flex-wrap gap-3 px-6 mb-6">

                <button
                    onClick={() => setFilter("daily")}
                    className={`px-4 py-2 rounded-lg text-white ${
                        filter === "daily"
                            ? "bg-blue-700"
                            : "bg-blue-500"
                    }`}
                >
                    Daily
                </button>

                <button
                    onClick={() => setFilter("weekly")}
                    className={`px-4 py-2 rounded-lg text-white ${
                        filter === "weekly"
                            ? "bg-green-700"
                            : "bg-green-500"
                    }`}
                >
                    Weekly
                </button>

                <button
                    onClick={() => setFilter("monthly")}
                    className={`px-4 py-2 rounded-lg text-white ${
                        filter === "monthly"
                            ? "bg-purple-700"
                            : "bg-purple-500"
                    }`}
                >
                    Monthly
                </button>

                <button
                    onClick={() => setFilter("yearly")}
                    className={`px-4 py-2 rounded-lg text-white ${
                        filter === "yearly"
                            ? "bg-orange-700"
                            : "bg-orange-500"
                    }`}
                >
                    Yearly
                </button>

            </div>

            {/* SUMMARY CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 mb-6">

                <div className="bg-white p-6 rounded-2xl shadow">
                    <h2 className="text-gray-500">
                        Total Revenue
                    </h2>

                    <p className="text-3xl font-bold text-green-600">
                        ${totalRevenue.toFixed(2)}
                    </p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow">
                    <h2 className="text-gray-500">
                        Total Orders
                    </h2>

                    <p className="text-3xl font-bold text-blue-600">
                        {totalOrders}
                    </p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow">
                    <h2 className="text-gray-500">
                        Customers
                    </h2>

                    <p className="text-3xl font-bold text-purple-600">
                        {totalCustomers}
                    </p>
                </div>

            </div>

            {/* CHARTS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-6">

                {/* REVENUE LINE */}
                <div className="bg-white p-4 rounded-2xl shadow">

                    <h2 className="font-bold mb-3">
                        Revenue Trend
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={300}
                    >

                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />

                            <Line
                                type="monotone"
                                dataKey="revenue"
                                stroke="#22c55e"
                                strokeWidth={3}
                            />
                        </LineChart>

                    </ResponsiveContainer>
                </div>

                {/* ORDERS BAR */}
                <div className="bg-white p-4 rounded-2xl shadow">

                    <h2 className="font-bold mb-3">
                        Orders Count
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={300}
                    >

                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />

                            <Bar
                                dataKey="orders"
                                fill="#3b82f6"
                            />
                        </BarChart>

                    </ResponsiveContainer>
                </div>

            </div>

            {/* PIE CHART */}
            <div className="px-6 mt-6">

                <div className="bg-white p-4 rounded-2xl shadow">

                    <h2 className="font-bold mb-3">
                        Order Status
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={350}
                    >

                        <PieChart>

                            <Pie
                                data={statusData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={120}
                                label
                            >
                                <Cell fill="#22c55e" />
                                <Cell fill="#facc15" />
                                <Cell fill="#ef4444" />
                            </Pie>

                            <Tooltip />
                            <Legend />

                        </PieChart>

                    </ResponsiveContainer>

                </div>
            </div>

            {/* ORDERS TABLE */}
            <div className="bg-white p-6 mt-6 mx-6 rounded-2xl shadow overflow-x-auto">

                <h2 className="font-bold mb-4">
                    Filtered Orders
                </h2>

                <table className="w-full text-left">

                    <thead>

                        <tr className="border-b bg-gray-100">

                            <th className="p-2">
                                Order ID
                            </th>

                            <th className="p-2">
                                Status
                            </th>

                            <th className="p-2">
                                Date
                            </th>

                            <th className="p-2">
                                Customer_ID
                            </th>

                            <th className="p-2">
                                Staff
                            </th>

                            <th className="p-2">
                                Total
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredOrders.map((o) => (

                            <tr
                                key={o.Order_ID}
                                className="border-b hover:bg-gray-50"
                            >

                                <td className="p-2">
                                    {o.Order_ID}
                                </td>

                                <td className="p-2">
                                    {o.Order_status}
                                </td>

                                <td className="p-2">
                                    {o.Order_date}
                                </td>

                                <td className="p-2">
                                    {o.Customer_ID}
                                </td>

                                <td className="p-2">
                                    {o.StaffID}
                                </td>

                                <td className="p-2 font-semibold text-green-600">
                                    ${o.Total_amount}
                                </td>

                            </tr>
                        ))}

                    </tbody>

                </table>

            </div>

        </Layout>
    );
}

export default Dashboard;
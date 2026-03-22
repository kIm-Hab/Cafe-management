import { useState } from "react";
import Layout from "../components/Layout";
import Card from "../components/Card";

function Dashboard() {
    const [selected, setSelected] = useState(null);

    const reports = {
        daily: {
            detail_report: [
                {
                    "order_id": 1,
                    "Customer_name": "Sarah",
                    "Product": "Coffee",
                    "size": "S",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 2,
                    "Customer_name": "Venty",
                    "Product": "Latte",
                    "size": "M",
                    "qty": 1,
                    "Amount": 1.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
            ],
        },

        weekly: {
            detail_report: [
                {
                    "order_id": 1,
                    "Customer_name": "Sarah",
                    "Product": "Coffee",
                    "size": "S",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 2,
                    "Customer_name": "Venty",
                    "Product": "Latte",
                    "size": "M",
                    "qty": 1,
                    "Amount": 1.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },

            ],
        },
        monthly: {
            detail_report: [
                {
                    "order_id": 1,
                    "Customer_name": "Sarah",
                    "Product": "Coffee",
                    "size": "S",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 2,
                    "Customer_name": "Venty",
                    "Product": "Latte",
                    "size": "M",
                    "qty": 1,
                    "Amount": 1.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
            ],
        },
        yearly: {
            detail_report: [
                {
                    "order_id": 1,
                    "Customer_name": "Sarah",
                    "Product": "Coffee",
                    "size": "S",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 2,
                    "Customer_name": "Venty",
                    "Product": "Latte",
                    "size": "M",
                    "qty": 1,
                    "Amount": 1.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
                {
                    "order_id": 3,
                    "Customer_name": "John",
                    "Product": "Americano",
                    "size": "M",
                    "qty": 2,
                    "Amount": 2.5,
                },
            ],
        },
    };
    const calculateReport = (data) => {
        if (!data || data.length === 0) {
            return { total: 0, orders: 0, customers: 0 };
        }

        const total = data.reduce((sum, item) => sum + item.Amount * item.qty, 0);

        const orders = data.length;

        const uniqueCustomers = new Set(data.map((item) => item.Customer_name));
        const customers = uniqueCustomers.size;

        return { total, orders, customers };
    };
    const summary = selected
        ? calculateReport(reports[selected].detail_report)
        : { total: 0, orders: 0, customers: 0 };

    const summaries = {
        daily: calculateReport(reports.daily.detail_report),
        weekly: calculateReport(reports.weekly.detail_report),
        monthly: calculateReport(reports.monthly.detail_report),
        yearly: calculateReport(reports.yearly.detail_report),
    };
    return (
        <Layout>
            <h1 className="text-3xl font-bold mb-6 p-6 text-emerald-400">Dashboard 📊</h1>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6 p-6">
                <div onClick={() => setSelected("daily")}>
                    <Card title="Daily Revenue" value={`$${summaries.daily.total}`} />
                </div>

                <div onClick={() => setSelected("weekly")}>
                    <Card title="Weekly Revenue" value={`$${summaries.weekly.total}`} />
                </div>

                <div onClick={() => setSelected("monthly")}>
                    <Card title="Monthly Revenue" value={`$${summaries.monthly.total}`} />
                </div>

                <div onClick={() => setSelected("yearly")}>
                    <Card title="Yearly Revenue" value={`$${summaries.yearly.total}`} />
                </div>
            </div>

            {/* Detailed Report (Dropdown style) */}
            {selected && (
                <div className="bg-white p-6 shadow-md ml-2 mr-2 rounded-2xl">
                    <h2 className="text-xl font-bold mb-4 capitalize">
                        {selected} Report Details
                    </h2>



                    <p><strong>Total Revenue:</strong> ${summary.total}</p>
                    <p><strong>Total Orders:</strong> {summary.orders}</p>
                    <p><strong>Total Customers:</strong> {summary.customers}</p>

                    {/* Example extra detail */}
                    {reports[selected].detail_report ? (
                        <div className="mt-4 overflow-x-auto">
                            <h3 className="font-semibold mb-2">Breakdown:</h3>

                            <table className="w-full border border-gray-200 text-sm">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="p-2 border">Order ID</th>
                                        <th className="p-2 border">Customer</th>
                                        <th className="p-2 border">Product</th>
                                        <th className="p-2 border">Size</th>
                                        <th className="p-2 border">Qty</th>
                                        <th className="p-2 border">Amount</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {reports[selected].detail_report.map((d) => (
                                        <tr key={d.order_id} className="text-center hover:bg-gray-50">
                                            <td className="p-2 border">{d.order_id}</td>
                                            <td className="p-2 border">{d.Customer_name}</td>
                                            <td className="p-2 border">{d.Product}</td>
                                            <td className="p-2 border">{d.size}</td>
                                            <td className="p-2 border">{d.qty}</td>
                                            <td className="p-2 border">${d.Amount}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="mt-4 text-gray-500">No detailed report available.</p>
                    )}
                </div>
            )}
        </Layout>
    );
}

export default Dashboard;
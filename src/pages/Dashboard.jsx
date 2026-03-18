import { useState } from "react";
import Layout from "../components/Layout";
import Card from "../components/Card";

function Dashboard() {
    const [selected, setSelected] = useState(null);

    const reports = {
        daily: {
            total: 120,
            orders: 25,
            customers: 20,
        },
        weekly: {
            total: 800,
            orders: 150,
            customers: 130,
        },
        monthly: {
            total: 3200,
            orders: 600,
            customers: 500,
        },
        yearly: {
            total: 40000,
            orders: 7000,
            customers: 6000,
        },
    };

    return (
        <Layout>
            <h1 className="text-3xl font-bold mb-6 p-6 text-white">Dashboard 📊</h1>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6 p-6">
                <div onClick={() => setSelected("daily")}>
                    <Card title="Daily Revenue" value={`$${reports.daily.total}`} />
                </div>

                <div onClick={() => setSelected("weekly")}>
                    <Card title="Weekly Revenue" value={`$${reports.weekly.total}`} />
                </div>

                <div onClick={() => setSelected("monthly")}>
                    <Card title="Monthly Revenue" value={`$${reports.monthly.total}`} />
                </div>

                <div onClick={() => setSelected("yearly")}>
                    <Card title="Yearly Revenue" value={`$${reports.yearly.total}`} />
                </div>
            </div>

            {/* Detailed Report (Dropdown style) */}
            {selected && (
                <div className="bg-white p-6 shadow-md ml-2 mr-2 rounded-2xl">
                    <h2 className="text-xl font-bold mb-4 capitalize">
                        {selected} Report Details
                    </h2>

                    <p><strong>Total Revenue:</strong> ${reports[selected].total}</p>
                    <p><strong>Total Orders:</strong> {reports[selected].orders}</p>
                    <p><strong>Total Customers:</strong> {reports[selected].customers}</p>

                    {/* Example extra detail */}
                    <div className="mt-4">
                        <h3 className="font-semibold mb-2">Breakdown:</h3>
                        <ul className="list-disc ml-6 text-gray-600">
                            <li>Drinks Sales</li>
                            <li>Food Sales</li>
                            <li>Other Items</li>
                        </ul>
                    </div>
                </div>
            )}
        </Layout>
    );
}

export default Dashboard;
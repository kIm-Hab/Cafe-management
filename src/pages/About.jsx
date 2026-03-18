import Layout from "../components/Layout";

function About() {
    return (
        <Layout>
            <div className="max-w-4xl mx-auto p-6">

                <h1 className="text-4xl font-bold mb-4 text-white">About Our System ☕</h1>

                <p className="text-white mb-6">
                    The Café Management System is designed to help café owners manage their daily operations efficiently.
                    From tracking sales to managing staff and inventory, everything is in one place.
                </p>

                {/* Features */}
                <h2 className="text-2xl font-semibold mb-3 text-white">🚀 Features</h2>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-white p-4 rounded-xl shadow">
                        <h3 className="font-bold">📊 Dashboard</h3>
                        <p className="text-sm">
                            View daily, weekly, monthly, and yearly reports of revenue and customers.
                        </p>
                    </div>

                    <div className="bg-white p-4 rounded-xl shadow">
                        <h3 className="font-bold">📦 Inventory</h3>
                        <p className="text-sm text-gray-600">
                            Track product quantities and get alerts when items are running low.
                        </p>
                    </div>

                    <div className="bg-white p-4 rounded-xl shadow">
                        <h3 className="font-bold">👥 Staff Management</h3>
                        <p className="text-sm text-gray-600">
                            Monitor employee performance, attendance, and personal details.
                        </p>
                    </div>

                    <div className="bg-white p-4 rounded-xl shadow">
                        <h3 className="font-bold">🔒 Secure Login</h3>
                        <p className="text-sm text-gray-600">
                            Protect your system with authentication and user access control.
                        </p>
                    </div>
                </div>

                {/* Mission */}
                <h2 className="text-2xl font-semibold mb-3 text-white">🎯 Our Mission</h2>
                <p className="text-white">
                    Our goal is to simplify café management by providing an easy-to-use system that improves productivity,
                    reduces manual work, and helps business owners make better decisions.
                </p>

            </div>
        </Layout>
    );
}

export default About;
import { useState } from "react";
import Layout from "../components/Layout";

function Inventory() {
    const [products, setProducts] = useState([
        { id: 1, name: "Coffee", qty: 20 },
        { id: 2, name: "Milk", qty: 5 },
        { id: 3, name: "Sugar", qty: 2 },
    ]);

    const [form, setForm] = useState({
        id: "",
        name: "",
        qty: "",
    });

    const [editing, setEditing] = useState(false);

    const LOW_STOCK = 5;

    // Add or Update
    const handleSubmit = () => {
        if (!form.id || !form.name || !form.qty) return;

        if (editing) {
            setProducts(products.map(p =>
                p.id === form.id ? form : p
            ));
            setEditing(false);
        } else {
            setProducts([...products, form]);
        }

        setForm({ id: "", name: "", qty: "" });
    };

    // Edit
    const handleEdit = (product) => {
        setForm(product);
        setEditing(true);
    };

    // Delete
    const handleDelete = (id) => {
        setProducts(products.filter(p => p.id !== id));
    };

    return (
        <Layout>
            <h1 className="text-3xl font-bold mb-6 p-6 text-orange-200">Inventory 📦</h1>

            {/* Form */}
            <div className="bg-white p-4 rounded-2xl shadow-md mb-6 ml-2 mr-2">
                <h2 className="text-xl mb-4">
                    {editing ? "Edit Product" : "Add Product"}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                        type="number"
                        placeholder="Product ID"
                        className="p-2 border rounded"
                        value={form.id}
                        onChange={(e) => setForm({ ...form, id: Number(e.target.value) })}
                    />

                    <input
                        type="text"
                        placeholder="Product Name"
                        className="p-2 border rounded"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />

                    <input
                        type="number"
                        placeholder="Quantity"
                        className="p-2 border rounded"
                        value={form.qty}
                        onChange={(e) => setForm({ ...form, qty: Number(e.target.value) })}
                    />
                </div>

                <button
                    onClick={handleSubmit}
                    className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                    {editing ? "Update" : "Add"}
                </button>
            </div>

            {/* Table */}
            <div className="bg-white p-4 rounded-2xl shadow-md ml-2 mr-2">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b">
                            <th className="p-2">ID</th>
                            <th className="p-2">Name</th>
                            <th className="p-2">Quantity</th>
                            <th className="p-2">Status</th>
                            <th className="p-2">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map((p) => (
                            <tr key={p.id} className="border-b hover:bg-gray-50">
                                <td className="p-2">{p.id}</td>
                                <td className="p-2">{p.name}</td>

                                <td className="p-2">
                                    {p.qty}
                                </td>

                                {/* Low stock warning */}
                                <td className="p-2">
                                    {p.qty <= LOW_STOCK ? (
                                        <span className="text-red-500 font-semibold">
                                            Low Stock ⚠️
                                        </span>
                                    ) : (
                                        <span className="text-green-600">
                                            OK
                                        </span>
                                    )}
                                </td>

                                {/* Actions */}
                                <td className="p-2 space-x-2">
                                    <button
                                        onClick={() => handleEdit(p)}
                                        className="bg-yellow-400 px-2 py-1 rounded"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(p.id)}
                                        className="bg-red-500 text-white px-2 py-1 rounded"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Layout>
    );
}

export default Inventory;
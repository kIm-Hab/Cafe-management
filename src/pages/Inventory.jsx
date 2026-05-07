import { useEffect, useState } from "react";
import Layout from "../components/Layout";

function Inventory() {
    const [items, setItems] = useState([]);
    const [products, setProducts] = useState([]);

    const [form, setForm] = useState({
        Product_ID: "",
        Quantity: "",
        Supplier_ID: "",
        reorder_level: ""
    });

    const [editing, setEditing] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    // 🔄 LOAD INVENTORY
    const fetchInventory = () => {
        fetch("http://localhost/cafe-api/inventory/inven_get.php")
            .then(res => res.json())
            .then(res => {
                if (res.success) setItems(res.data);
            });
    };

    // 🔄 LOAD PRODUCTS
    const fetchProducts = () => {
        fetch("http://localhost/cafe-api/products/get.php")
            .then(res => res.json())
            .then(res => {
                if (res.success) setProducts(res.data);
            });
    };

    useEffect(() => {
        fetchInventory();
        fetchProducts();
    }, []);

    // ➕ / ✏️ ADD OR UPDATE
    const handleSubmit = () => {
        if (!form.Product_ID || !form.Quantity) return;

        const url = editing
            ? "http://localhost/cafe-api/inventory/inven_update.php"
            : "http://localhost/cafe-api/inventory/inven_create.php";

        const payload = editing
            ? { ...form, Inventory_id: selectedId }
            : form;

        fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        })
        .then(res => res.json())
        .then(() => {
            fetchInventory();
            setForm({
                Product_ID: "",
                Quantity: "",
                Supplier_ID: "",
                reorder_level: ""
            });
            setEditing(false);
            setSelectedId(null);
        });
    };

    // ❌ DELETE
    const handleDelete = (id) => {
        fetch("http://localhost/cafe-api/inventory/inven_delete.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ Inventory_id: id })
        })
        .then(() => fetchInventory());
    };

    // ✏️ CLICK ROW TO EDIT
    const handleRowClick = (item) => {
        setForm({
            Product_ID: item.Product_ID,
            Quantity: item.Quantity,
            Supplier_ID: item.Supplier_ID,
            reorder_level: item.reorder_level
        });

        setSelectedId(item.Inventory_id);
        setEditing(true);
    };

    return (
        <Layout>

            <h1 className="text-3xl font-bold mb-6 p-6 text-orange-200">
                Inventory 📦
            </h1>

            {/* FORM */}
            <div className="bg-white p-4 rounded-2xl shadow mb-6">

                <h2 className="text-xl mb-4">
                    {editing ? "Update Inventory" : "Add Inventory"}
                </h2>

                <div className="grid grid-cols-4 gap-4">

                    {/* PRODUCT DROPDOWN */}
                    <select
                        value={form.Product_ID}
                        onChange={(e) =>
                            setForm({ ...form, Product_ID: e.target.value })
                        }
                        className="p-2 border rounded"
                    >
                        <option value="">Select Product</option>
                        {products.map(p => (
                            <option key={p.Product_ID} value={p.Product_ID}>
                                {p.Product_Name}
                            </option>
                        ))}
                    </select>

                    <input
                        type="number"
                        placeholder="Quantity"
                        value={form.Quantity}
                        onChange={(e) =>
                            setForm({ ...form, Quantity: e.target.value })
                        }
                        className="p-2 border rounded"
                    />

                    <input
                        type="number"
                        placeholder="Supplier ID"
                        value={form.Supplier_ID}
                        onChange={(e) =>
                            setForm({ ...form, Supplier_ID: e.target.value })
                        }
                        className="p-2 border rounded"
                    />

                    <input
                        type="number"
                        placeholder="Reorder Level"
                        value={form.reorder_level}
                        onChange={(e) =>
                            setForm({ ...form, reorder_level: e.target.value })
                        }
                        className="p-2 border rounded"
                    />

                </div>

                <button
                    onClick={handleSubmit}
                    className={`mt-4 px-4 py-2 rounded text-white ${
                        editing ? "bg-yellow-500" : "bg-blue-600"
                    }`}
                >
                    {editing ? "Update" : "Add"}
                </button>

            </div>

            {/* TABLE */}
            <div className="bg-white p-4 rounded-2xl shadow">

                <table className="w-full text-left">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Product</th>
                            <th>Qty</th>
                            <th>Supplier</th>
                            <th>Updated</th>
                            <th>Reorder</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {items.map(i => (
                            <tr
                                key={i.Inventory_id}
                                onClick={() => handleRowClick(i)}
                                className="cursor-pointer hover:bg-gray-100"
                            >
                                <td className=" p-3">{i.Inventory_id}</td>
                                <td className=" p-3">{i.Product_Name}</td>
                                <td className=" p-3">{i.Quantity}</td>
                                <td className=" p-3">{i.Supplier_ID}</td>
                                <td className=" p-3">{i.last_Updated}</td>
                                <td className=" p-3">{i.reorder_level}</td>

                                <td>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation(); // 🔥 prevent row click
                                            handleDelete(i.Inventory_id);
                                        }}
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
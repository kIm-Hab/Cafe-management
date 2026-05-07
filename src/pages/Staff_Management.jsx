import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { X } from "lucide-react";

function StaffManagement() {
    const [staff, setStaff] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(false);

    const [form, setForm] = useState({
        StaffID: "",
        StaffName: "",
        Gender: "",
        BirthofDate: "",
        Staff_PhoneNumber: "",
        Staff_Address: "",
        Staff_position: "",
        HiredDate: "",
        Salary: ""
    });

    // 🔄 GET STAFF FROM DATABASE
    const fetchStaff = () => {
        fetch("http://localhost/cafe-api/staff/get.php")
            .then(res => res.json())
            .then(res => {
                if (res.success) {
                    setStaff(res.data);
                } else {
                    console.error(res.message);
                }
            })
            .catch(err => console.error(err));
    };

    useEffect(() => {
        fetchStaff();
    }, []);

    // ➕ ADD STAFF
    const handleSubmit = () => {
        const url = editing
            ? "http://localhost/cafe-api/staff/update.php"
            : "http://localhost/cafe-api/staff/create.php";

        fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(form)
        })
        .then(res => res.json())
        .then(() => {
            fetchStaff();
            setModalOpen(false);
            setEditing(false);
            setForm({
                StaffID: "",
                StaffName: "",
                Gender: "",
                BirthofDate: "",
                Staff_PhoneNumber: "",
                Staff_Address: "",
                Staff_position: "",
                HiredDate: "",
                Salary: ""
            });
        })
        .catch(err => console.error(err));
    };

    // ✏️ EDIT
    const handleEdit = (s) => {
        setForm(s);
        setEditing(true);
        setModalOpen(true);
    };

    // ❌ DELETE
    const handleDelete = (id) => {
        fetch("http://localhost/cafe-api/staff/delete.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ StaffID: id })
        })
        .then(res => res.json())
        .then(() => fetchStaff());
    };

    return (
        <Layout>
            <h1 className="text-3xl font-bold mb-6 p-6 text-fuchsia-500">
                Staff Management 👥
            </h1>

            <button
                onClick={() => {
                    setForm({
                        StaffID: "",
                        StaffName: "",
                        Gender: "",
                        BirthofDate: "",
                        Staff_PhoneNumber: "",
                        Staff_Address: "",
                        Staff_position: "",
                        HiredDate: "",
                        Salary: ""
                    });
                    setEditing(false);
                    setModalOpen(true);
                }}
                className="mb-4 bg-green-600 text-white px-4 py-2 rounded-lg ml-6"
            >
                Add Staff
            </button>

            {/* TABLE */}
            <div className="bg-white p-4 rounded-2xl shadow-md overflow-x-auto ml-2 mr-2">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b bg-gray-100">
                            <th className="p-2">ID</th>
                            <th className="p-2">Name</th>
                            <th className="p-2">Gender</th>
                            <th className="p-2">Phone</th>
                            <th className="p-2">Position</th>
                            <th className="p-2">Salary</th>
                            <th className="p-2">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {staff.map((s) => (
                            <tr key={s.StaffID} className="border-b">
                                <td className="p-2">{s.StaffID}</td>
                                <td className="p-2">{s.StaffName}</td>
                                <td className="p-2">{s.Gender}</td>
                                <td className="p-2">{s.Staff_PhoneNumber}</td>
                                <td className="p-2">{s.Staff_position}</td>
                                <td className="p-2">${s.Salary}</td>

                                <td className="p-2 space-x-2">
                                    <button
                                        onClick={() => handleEdit(s)}
                                        className="bg-yellow-400 px-2 py-1 rounded"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(s.StaffID)}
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

            {/* MODAL */}
            {modalOpen && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-xl w-[400px] relative">
                        <button
                            onClick={() => setModalOpen(false)}
                            className="absolute top-2 right-2"
                        >
                            <X />
                        </button>

                        <h2 className="text-xl mb-4">
                            {editing ? "Edit Staff" : "Add Staff"}
                        </h2>

                        <div className="space-y-2">
                            <input className="border p-2 w-full" placeholder="Name"
                                value={form.StaffName}
                                onChange={e => setForm({ ...form, StaffName: e.target.value })}
                            />

                            <input className="border p-2 w-full" placeholder="Gender"
                                value={form.Gender}
                                onChange={e => setForm({ ...form, Gender: e.target.value })}
                            />

                            <input className="border p-2 w-full" placeholder="Phone"
                                value={form.Staff_PhoneNumber}
                                onChange={e => setForm({ ...form, Staff_PhoneNumber: e.target.value })}
                            />

                            <input className="border p-2 w-full" placeholder="Address"
                                value={form.Staff_Address}
                                onChange={e => setForm({ ...form, Staff_Address: e.target.value })}
                            />

                            <input className="border p-2 w-full" placeholder="Position"
                                value={form.Staff_position}
                                onChange={e => setForm({ ...form, Staff_position: e.target.value })}
                            />

                            <input className="border p-2 w-full" placeholder="Salary"
                                value={form.Salary}
                                onChange={e => setForm({ ...form, Salary: e.target.value })}
                            />
                        </div>

                        <button
                            onClick={handleSubmit}
                            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded w-full"
                        >
                            {editing ? "Update" : "Add"}
                        </button>
                    </div>
                </div>
            )}
        </Layout>
    );
}

export default StaffManagement;
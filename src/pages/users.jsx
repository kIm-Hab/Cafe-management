import { useEffect, useState } from "react";
import Layout from "../components/Layout";

function Users() {

    const [users, setUsers] = useState([]);

    const [form, setForm] = useState({
        User_ID: "",
        Username: "",
        Email: "",
        Password: "",
        Role: "staff",
        StaffID: ""
    });

    const [editing, setEditing] = useState(false);

    // 🔄 GET USERS
    const fetchUsers = () => {
        fetch("http://localhost/cafe-api/users/user_get.php")
            .then(res => res.json())
            .then(res => {
                if (res.success) {
                    setUsers(res.data);
                } else {
                    console.log(res.message);
                }
            });
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // 📝 INPUT CHANGE
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // ➕ ADD / UPDATE USER
    const handleSubmit = () => {

    console.log("SENDING UPDATE:", form); // 👈 ADD THIS

    const url = editing
        ? "http://localhost/cafe-api/users/user_update.php"
        : "http://localhost/cafe-api/users/user_create.php";

    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
    })
    .then(res => res.json())
    .then(res => {
        console.log("RESPONSE:", res);
    })
    .catch(err => console.log("ERROR:", err));
};
    // ✏️ EDIT USER
    const handleEdit = (user) => {
    setForm({
        User_ID: user.User_ID,
        Username: user.Username || "",
        Email: user.Email || "",
        Password: "",
        Role: user.Role || "staff",
        StaffID: user.StaffID || ""
    });

    setEditing(true);
};

    // ❌ DELETE USER
    const handleDelete = (id) => {
        fetch("http://localhost/cafe-api/users/user_delete.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ User_ID: id })
        })
        .then(res => res.json())
        .then(res => {
            if (res.success) {
                fetchUsers();
            } else {
                alert(res.message);
            }
        });
    };

    return (
        <Layout>

            <h1 className="text-3xl font-bold mb-6 p-6 text-orange-200">
                Users 👤
            </h1>

            {/* FORM */}
            <div className="bg-white p-4 rounded-2xl shadow-md mb-6 ml-2 mr-2">

                <h2 className="text-xl mb-4">
                    {editing ? "Edit User" : "Add User"}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    <input
                        name="Username"
                        type="text"
                        placeholder="Username"
                        className="p-2 border rounded"
                        value={form.Username}
                        onChange={handleChange}
                    />

                    <input
                        name="Email"
                        type="email"
                        placeholder="Email"
                        className="p-2 border rounded"
                        value={form.Email}
                        onChange={handleChange}
                    />

                    <input
                        name="Password"
                        type="text"
                        placeholder="Password"
                        className="p-2 border rounded"
                        value={form.Password}
                        onChange={handleChange}
                    />

                    <input
                        name="StaffID"
                        type="number"
                        placeholder="Staff ID (optional)"
                        className="p-2 border rounded"
                        value={form.StaffID}
                        onChange={handleChange}
                    />

                    <select
                        name="Role"
                        className="p-2 border rounded"
                        value={form.Role}
                        onChange={handleChange}
                    >
                        <option value="admin">Admin</option>
                        <option value="staff">Staff</option>
                    </select>

                </div>

                <button
                    onClick={handleSubmit}
                    className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                    {editing ? "Update" : "Add"}
                </button>

            </div>

            {/* TABLE */}
            <div className="bg-white p-4 rounded-2xl shadow-md ml-2 mr-2">

                <table className="w-full text-left">

                    <thead>
                        <tr className="border-b">
                            <th className="p-2">ID</th>
                            <th className="p-2">Username</th>
                            <th className="p-2">Email</th>
                            <th className="p-2">Role</th>
                            <th className="p-2">StaffID</th>
                            <th className="p-2">Created</th>
                            <th className="p-2">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((u) => (
                            <tr key={u.User_ID} className="border-b">

                                <td className="p-2">{u.User_ID}</td>
                                <td className="p-2">{u.Username}</td>
                                <td className="p-2">{u.Email}</td>
                                <td className="p-2">{u.Role}</td>
                                <td className="p-2">{u.StaffID ?? "-"}</td>
                                <td className="p-2">{u.Created_at}</td>

                                <td className="p-2 space-x-2">

                                    <button
                                        onClick={() => handleEdit(u)}
                                        className="bg-yellow-400 px-2 py-1 rounded"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(u.User_ID)}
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

export default Users;
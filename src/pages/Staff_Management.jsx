import { useState } from "react";
import Layout from "../components/Layout";
import { X } from "lucide-react";

function StaffManagement() {
    const [staff, setStaff] = useState([
        {
            id: 1,
            name: "John Doe",
            gender: "Male",
            photo: "https://i.pravatar.cc/150?img=1",
            role: "Barista",
            salary: 400,
            startDate: "2021-03-01",
            description: "Hardworking, friendly, handles customers well.",
            attendance: {
                weekly: { present: 5, absent: 0 },
                monthly: { present: 20, absent: 2 },
                totalAbsent: 2,
            },
        },
        {
            id: 2,
            name: "Jane Smith",
            gender: "Female",
            photo: "https://i.pravatar.cc/150?img=2",
            role: "Cashier",
            salary: 350,
            startDate: "2022-01-15",
            description: "Polite with customers, occasionally late, friendly.",
            attendance: {
                weekly: { present: 4, absent: 1 },
                monthly: { present: 18, absent: 4 },
                totalAbsent: 5,
            },
        },
        {
            id: 3,
            name: "Mark Lee",
            gender: "Male",
            photo: "https://i.pravatar.cc/150?img=3",
            role: "Barista",
            salary: 380,
            startDate: "2020-08-10",
            description: "Occasionally late, great with customers.",
            attendance: {
                weekly: { present: 3, absent: 2 },
                monthly: { present: 15, absent: 6 },
                totalAbsent: 8,
            },
        },
    ]);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({
        id: "",
        name: "",
        gender: "",
        photo: "",
        role: "",
        salary: "",
        startDate: "",
        description: "",
        attendance: { weekly: { present: 0, absent: 0 }, monthly: { present: 0, absent: 0 }, totalAbsent: 0 },
    });

    // Open modal for Add
    const handleAdd = () => {
        setForm({
            id: "",
            name: "",
            gender: "",
            photo: "",
            role: "",
            salary: "",
            startDate: "",
            description: "",
            attendance: { weekly: { present: 0, absent: 0 }, monthly: { present: 0, absent: 0 }, totalAbsent: 0 },
        });
        setEditing(false);
        setModalOpen(true);
    };

    // Open modal for Edit
    const handleEdit = (emp) => {
        setForm(emp);
        setEditing(true);
        setModalOpen(true);
    };

    // Delete
    const handleDelete = (id) => {
        setStaff(staff.filter((s) => s.id !== id));
    };

    // Auto-update total absent
    const updateTotalAbsent = (attendance) => {
        return attendance.weekly.absent + attendance.monthly.absent;
    };

    // Submit Add/Edit
    const handleSubmit = () => {
        const updatedForm = {
            ...form,
            attendance: { ...form.attendance, totalAbsent: updateTotalAbsent(form.attendance) },
        };

        if (editing) {
            setStaff(staff.map((s) => (s.id === form.id ? updatedForm : s)));
        } else {
            setStaff([...staff, updatedForm]);
        }
        setModalOpen(false);
    };

    // Color-coding logic
    const getRowColor = (attendance) => {
        if (attendance.weekly.absent > 2 || attendance.monthly.absent > 5) return "bg-red-100";
        if (attendance.weekly.absent > 1 || attendance.monthly.absent > 3) return "bg-yellow-100";
        return "bg-green-100";
    };

    return (
        <Layout>
            <h1 className="text-3xl font-bold mb-6 p-6 text-fuchsia-500">Staff Management 👥</h1>

            <button
                onClick={handleAdd}
                className="mb-4 bg-green-600 text-white px-4 py-2 rounded-lg ml-6"
            >
                Add Staff
            </button>

            {/* Staff Table */}
            <div className="bg-white p-4 rounded-2xl shadow-md overflow-x-auto ml-2 mr-2">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b bg-gray-100">
                            <th className="p-2">Photo</th>
                            <th className="p-2">ID</th>
                            <th className="p-2">Name</th>
                            <th className="p-2">Gender</th>
                            <th className="p-2">Role</th>
                            <th className="p-2">Salary</th>
                            <th className="p-2">Week</th>
                            <th className="p-2">Month</th>
                            <th className="p-2">Total Absent</th>
                            <th className="p-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {staff.map((emp) => (
                            <tr
                                key={emp.id}
                                
                                className={`${getRowColor(emp.attendance)} border-b hover:bg-gray-200 cursor-pointer`}
                            >
                                <td className="p-2">
                                    <img src={emp.photo} className="w-12 h-12 rounded-full" alt="" />
                                </td>
                                <td className="p-2">{emp.id}</td>
                                <td className="p-2">{emp.name}</td>
                                <td className="p-2">{emp.gender}</td>
                                <td className="p-2">{emp.role}</td>
                                <td className="p-2">${emp.salary}</td>
                                <td className="p-2">{emp.attendance.weekly.present}/{emp.attendance.weekly.absent}</td>
                                <td className="p-2">{emp.attendance.monthly.present}/{emp.attendance.monthly.absent}</td>
                                <td className="p-2">{emp.attendance.totalAbsent}</td>
                                <td className="p-2 space-x-2">
                                    <button onClick={() => setSelectedEmployee(emp)} className="bg-blue-400 px-2 py-1 rounded">Info</button>
                                    
                                    <button onClick={() => handleEdit(emp)} className="bg-yellow-400 px-2 py-1 rounded">Edit</button>
                                    <button onClick={() => handleDelete(emp.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {modalOpen && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white w-11/12 max-w-md p-6 rounded-2xl shadow-lg relative overflow-y-auto max-h-[90vh]">
                        <button onClick={() => setModalOpen(false)} className="absolute top-3 right-3 text-gray-500"><X/></button>

                        <h2 className="text-2xl font-bold mb-4">{editing ? "Edit Staff" : "Add Staff"}</h2>

                        <div className="grid grid-cols-1 gap-3">
                            <p>ID</p>
                            <input type="number" placeholder="ID" className="p-2 border rounded" value={form.id} onChange={(e) => setForm({ ...form, id: Number(e.target.value) })} />
                            <p>Name</p>
                            <input type="text" placeholder="Name" className="p-2 border rounded" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                            <p>Gender</p>
                            <input type="text" placeholder="Gender" className="p-2 border rounded" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} />
                            <p>Role</p>
                            <input type="text" placeholder="Role" className="p-2 border rounded" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
                            <p>Salary</p>
                            <input type="number" placeholder="Salary" className="p-2 border rounded" value={form.salary} onChange={(e) => setForm({ ...form, salary: Number(e.target.value) })} />
                            <p>Start Date</p>
                            <input type="text" placeholder="Start Date" className="p-2 border rounded" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
                            <p>Photo</p>
                            <input type="text" placeholder="Photo URL" className="p-2 border rounded" value={form.photo} onChange={(e) => setForm({ ...form, photo: e.target.value })} />
                            <p>Description</p>
                            <input type="text" placeholder="Description" className="p-2 border rounded" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />

                            {/* Attendance inputs */}
                            <div className="grid grid-cols-2 gap-2">
                                <p>Week Present</p>
                                <input type="number" placeholder="Week Present" className="p-2 border rounded" value={form.attendance.weekly.present} onChange={(e) => setForm({ ...form, attendance: { ...form.attendance, weekly: { ...form.attendance.weekly, present: Number(e.target.value) } } })} />
                                <p>Week Absent</p>
                                <input type="number" placeholder="Week Absent" className="p-2 border rounded" value={form.attendance.weekly.absent} onChange={(e) => setForm({ ...form, attendance: { ...form.attendance, weekly: { ...form.attendance.weekly, absent: Number(e.target.value) } } })} />
                                <p>Month Present</p>
                                <input type="number" placeholder="Month Present" className="p-2 border rounded" value={form.attendance.monthly.present} onChange={(e) => setForm({ ...form, attendance: { ...form.attendance, monthly: { ...form.attendance.monthly, present: Number(e.target.value) } } })} />
                                <p>Month Absent</p>
                                <input type="number" placeholder="Month Absent" className="p-2 border rounded" value={form.attendance.monthly.absent} onChange={(e) => setForm({ ...form, attendance: { ...form.attendance, monthly: { ...form.attendance.monthly, absent: Number(e.target.value) } } })} />
                            </div>
                            <p className="text-gray-500 text-sm mt-1">Total Absent will be auto-calculated.</p>
                        </div>

                        <button onClick={handleSubmit} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg">
                            {editing ? "Update Staff" : "Add Staff"}
                        </button>
                    </div>
                </div>
            )}
            {/* View Employee Modal */}
            {selectedEmployee && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white w-11/12 max-w-lg p-6 rounded-2xl shadow-lg relative">

                        {/* Close button */}
                        <button
                            onClick={() => setSelectedEmployee(null)}
                            className="absolute top-3 right-3 text-gray-500"
                        >
                            <X/>
                        </button>

                        {/* Profile */}
                        <div className="text-center">
                            <img
                                src={selectedEmployee.photo}
                                className="w-28 h-28 rounded-full mx-auto mb-3 border"
                                alt=""
                            />
                            <h2 className="text-2xl font-bold">{selectedEmployee.name}</h2>
                            <p className="text-gray-500">ID: {selectedEmployee.id}</p>
                        </div>

                        {/* Details */}
                        <div className="mt-4 space-y-2 text-sm">
                            <p><strong>Gender:</strong> {selectedEmployee.gender}</p>
                            <p><strong>Role:</strong> {selectedEmployee.role}</p>
                            <p><strong>Salary:</strong> ${selectedEmployee.salary}</p>
                            <p><strong>Start Date:</strong> {selectedEmployee.startDate}</p>
                            <p><strong>Description:</strong> {selectedEmployee.description}</p>
                        </div>

                        {/* Attendance */}
                        <div className="mt-4 bg-gray-100 p-3 rounded-lg text-sm">
                            <p><strong>Weekly:</strong> {selectedEmployee.attendance.weekly.present} Present / {selectedEmployee.attendance.weekly.absent} Absent</p>
                            <p><strong>Monthly:</strong> {selectedEmployee.attendance.monthly.present} Present / {selectedEmployee.attendance.monthly.absent} Absent</p>
                            <p><strong>Total Absent:</strong> {selectedEmployee.attendance.totalAbsent}</p>
                        </div>

                    </div>
                </div>
            )}
        </Layout>
    );
}

export default StaffManagement;
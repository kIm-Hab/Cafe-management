import { useState } from "react";
import Layout from "../components/Layout";

function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Message sent! (frontend only)");
        setForm({ name: "", email: "", message: "" });
    };

    return (
        <Layout>
            <div className="max-w-3xl mx-auto p-6">

                <h1 className="text-4xl font-bold mb-4 text-white">Contact Us 📞</h1>

                <p className=" mb-6 text-white">
                    Have questions or need help? Reach out to us using the form below.
                </p>

                {/* Contact Info */}
                <div className="bg-white p-4 rounded-xl shadow mb-6">
                    <p><strong>📍 Location:</strong> Phnom Penh, Cambodia</p>
                    <p><strong>📧 Email:</strong> support@cafe-system.com</p>
                    <p><strong>📞 Phone:</strong> +855 12 345 678</p>
                </div>

                {/* Contact Form */}
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow space-y-4">

                    <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full p-2 border rounded"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                        className="w-full p-2 border rounded"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                    />

                    <textarea
                        placeholder="Your Message"
                        className="w-full p-2 border rounded h-32"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        required
                    />

                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                        Send Message
                    </button>
                </form>

            </div>
        </Layout>
    );
}

export default Contact;
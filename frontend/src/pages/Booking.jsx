import { useState } from "react";
import api from "../services/api.js";

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    room: "",
    date: ""
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    try {
      await api.post("/api/booking", form);
      setStatus("Booking successful! Check your email for confirmation.");
      setForm({ name: "", email: "", room: "", date: "" });
    } catch {
      setStatus("Booking failed. Please try again.");
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-6 text-center">Book Your Stay</h2>
      <form onSubmit={handleSubmit}>
        <input
          className="input"
          placeholder="Full Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className="input"
          placeholder="Email Address"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <select
          className="input"
          name="room"
          value={form.room}
          onChange={handleChange}
          required
        >
          <option value="">Select Room Type</option>
          <option value="Deluxe Suite">Deluxe Suite</option>
          <option value="Executive Room">Executive Room</option>
          <option value="Luxury Villa">Luxury Villa</option>
        </select>
        <input
          className="input"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <button
          type="submit"
          className="w-full mt-2 p-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Confirm Booking
        </button>
      </form>
      {status && (
        <p className="mt-4 text-center text-sm text-gray-700">{status}</p>
      )}
    </div>
  );
}

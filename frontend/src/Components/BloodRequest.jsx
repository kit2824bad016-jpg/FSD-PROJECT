import { useState } from "react";

export default function RequestBlood() {
  const [form, setForm] = useState({
    name: "",
    bloodGroup: "",
    hospital: "",
    contact: "",
    location: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Blood request submitted successfully!");
    setForm({
      name: "",
      bloodGroup: "",
      hospital: "",
      contact: "",
      location: "",
    });
  };

  return (
    <div className="page">
      <h1>🩸 Blood Request</h1>
      <p className="subtitle">
        Fill the form below to request blood during emergencies
      </p>

      <form className="request-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Patient Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <select
          name="bloodGroup"
          value={form.bloodGroup}
          onChange={handleChange}
          required
        >
          <option value="">Select Blood Group</option>
          <option>A+</option>
          <option>A-</option>
          <option>B+</option>
          <option>B-</option>
          <option>O+</option>
          <option>O-</option>
          <option>AB+</option>
          <option>AB-</option>
        </select>

        <input
          type="text"
          name="hospital"
          placeholder="Hospital Name"
          value={form.hospital}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="contact"
          placeholder="Contact Number"
          value={form.contact}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="City / Location"
          value={form.location}
          onChange={handleChange}
          required
        />

        <button type="submit">Request Blood</button>
      </form>
    </div>
  );
}

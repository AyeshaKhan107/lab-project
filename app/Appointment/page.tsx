"use client";

import { useState } from "react";

export default function AppointmentPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    testType: "",
    date: "",
    time: "",
    message: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

//   const handleSubmit = (e: any) => {
//     e.preventDefault();
//     alert("Appointment Submitted Successfully!");
//     console.log(form);
//   };
const handleSubmit = async (e: any) => {
  e.preventDefault();

  const res = await fetch("/api/appointment", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(form),
  });

  const data = await res.json();

  if (res.ok) {
    alert("Appointment Booked Successfully!");
  } else {
    alert("Error booking appointment");
  }
};

  return (
    <div
      style={{
        padding: "120px 60px",
        background: "#f4f7f9",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "60px",
          background: "white",
          padding: "60px",
          borderRadius: "20px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
        }}
      >
        {/* LEFT INFO SECTION */}
        <div>
          <h1
            style={{
              fontSize: "38px",
              marginBottom: "20px",
              color: "#1a2517",
            }}
          >
            Book an Appointment
          </h1>

          <p style={{ color: "#555", lineHeight: "1.8", marginBottom: "30px" }}>
            Schedule your laboratory test easily with City Clinics.
            Our professional medical team ensures accurate diagnostics
            and timely reporting.
          </p>

          <div style={{ lineHeight: "2", color: "#333" }}>
            <p>✔ Advanced Diagnostic Technology</p>
            <p>✔ Certified Medical Specialists</p>
            <p>✔ Fast & Accurate Reports</p>
            <p>✔ Home Sampling Available</p>
          </div>
        </div>

        {/* RIGHT FORM SECTION */}
        <div>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              onChange={handleChange}
              style={inputStyle}
            />

            <select
              name="testType"
              required
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="">Select Test Type</option>
              <option>CBC</option>
              <option>LFT</option>
              <option>KFT</option>
              <option>Lipid Profile</option>
              <option>Thyroid Panel</option>
            </select>

            <input
              type="date"
              name="date"
              required
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="time"
              name="time"
              required
              onChange={handleChange}
              style={inputStyle}
            />

            <textarea
              name="message"
              placeholder="Additional Notes (Optional)"
              rows={4}
              onChange={handleChange}
              style={{ ...inputStyle, resize: "none" }}
            ></textarea>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "15px",
                marginTop: "20px",
                borderRadius: "30px",
                border: "none",
                background: "#acc8a2",
                color: "#1a2517",
                fontWeight: "600",
                fontSize: "16px",
                cursor: "pointer",
                boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
              }}
            >
              Confirm Appointment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px 18px",
  marginBottom: "18px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  fontSize: "15px",
  outline: "none",
};
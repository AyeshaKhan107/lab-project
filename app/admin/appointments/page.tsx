"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // ✅ Admin Protection
  useEffect(() => {
    const admin = localStorage.getItem("citylab-admin");

    if (!admin) {
      router.push("/admin-login");
    } else {
      fetchAppointments();
    }
  }, []);

  // ✅ Fetch Appointments
  const fetchAppointments = async () => {
    try {
      const res = await fetch("/api/appointment");
      const data = await res.json();

      if (data.success && data.appointments) {
        setAppointments(data.appointments);
      } else if (Array.isArray(data)) {
        setAppointments(data);
      } else {
        setAppointments([]);
      }
    } catch (error) {
      console.log("Fetch Error:", error);
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Update Status
  const updateStatus = async (id: string, status: string) => {
    await fetch("/api/appointment/status", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });

    fetchAppointments();
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Confirmed":
        return { background: "#d1fae5", color: "#065f46" };
      case "Cancelled":
        return { background: "#fee2e2", color: "#991b1b" };
      default:
        return { background: "#fef3c7", color: "#92400e" };
    }
  };

  return (
    <div
      style={{
        padding: "120px 8%",
        background: "#f5f7f2",
        minHeight: "100vh",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      <h1
        style={{
          marginBottom: "40px",
          fontSize: "32px",
          fontWeight: "600",
          color: "#1a2517",
        }}
      >
        Appointment Management
      </h1>

      {loading && <p>Loading...</p>}

      {!loading && (
        <div
          style={{
            background: "white",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 15px 40px rgba(0,0,0,0.06)",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead style={{ background: "#1a2517", color: "white" }}>
              <tr>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Phone</th>
                <th style={thStyle}>Test</th>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>Time</th>
                <th style={thStyle}>Status</th>
              </tr>
            </thead>

            <tbody>
              {appointments.length > 0 ? (
                appointments.map((item) => (
                  <tr key={item._id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                    <td style={tdStyle}>{item.name}</td>
                    <td style={tdStyle}>{item.phone}</td>
                    <td style={tdStyle}>{item.testType}</td>
                    <td style={tdStyle}>{item.date}</td>
                    <td style={tdStyle}>{item.time}</td>

                    <td style={tdStyle}>
                      <span
                        style={{
                          padding: "6px 14px",
                          borderRadius: "20px",
                          fontSize: "13px",
                          fontWeight: "500",
                          ...getStatusStyle(item.status || "Pending"),
                        }}
                      >
                        {item.status || "Pending"}
                      </span>

                      {item.status !== "Confirmed" &&
                        item.status !== "Cancelled" && (
                          <div
                            style={{
                              marginTop: "8px",
                              display: "flex",
                              gap: "6px",
                            }}
                          >
                            <button
                              onClick={() =>
                                updateStatus(item._id, "Confirmed")
                              }
                              style={btnStyle}
                            >
                              Confirm
                            </button>

                            <button
                              onClick={() =>
                                updateStatus(item._id, "Cancelled")
                              }
                              style={{
                                ...btnStyle,
                                background: "#fee2e2",
                                color: "#991b1b",
                              }}
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    style={{
                      textAlign: "center",
                      padding: "20px",
                      color: "#777",
                    }}
                  >
                    No Appointments Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const thStyle = {
  padding: "16px",
  textAlign: "left" as const,
  fontWeight: "500",
  fontSize: "14px",
};

const tdStyle = {
  padding: "16px",
  color: "#1f2937",
  fontSize: "14px",
};

const btnStyle = {
  padding: "4px 8px",
  fontSize: "12px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  background: "#1a2517",
  color: "white",
};
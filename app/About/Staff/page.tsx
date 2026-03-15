
'use client';

import { useEffect, useState } from "react";

export default function HeadPage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 200);
  }, []);

  const fadeUp = {
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0px)" : "translateY(40px)",
    transition: "all 1s ease",
  };

  const fadeRight = {
    opacity: visible ? 1 : 0,
    transform: visible ? "translateX(0px)" : "translateX(60px)",
    transition: "all 1.2s ease",
  };

  return (
    <div
      style={{
        background: "#ffffff",
        minHeight: "100vh",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        color: "#1a1a1a",
      }}
    >
      {/* HEADER SECTION */}
      <div
        style={{
          background: "linear-gradient(to right, #f4f7f6, #ffffff)",
          padding: "80px 40px",
          borderBottom: "1px solid #e5e5e5",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h1
            style={{
              fontSize: "42px",
              fontWeight: "700",
              marginBottom: "15px",
              letterSpacing: "0.5px",
              ...fadeUp,
            }}
          >
            Laboratory Leadership
          </h1>

          <p
            style={{
              maxWidth: "600px",
              color: "#555",
              lineHeight: "1.8",
              fontSize: "16px",
              ...fadeUp,
            }}
          >
            Meet the distinguished professionals guiding City Clinics Laboratory
            with expertise, integrity, and commitment to excellence in diagnostic healthcare.
          </p>
        </div>
      </div>

      {/* MAIN PROFILE SECTION */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr", 
          gap: "60px",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "100px 40px",
          alignItems: "start",
        }}
      >
        <div style={fadeUp}>
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "700",
              marginBottom: "20px",
              color: "#2d3e28",
              borderBottom: "2px solid #acc8a2",
              paddingBottom: "8px",
            }}
          >
            Areas of Expertise
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "15px",
            }}
          >
            {[
              "Advanced Clinical Diagnostics",
              "Laboratory Automation Systems",
              "Quality Assurance & Compliance",
              "Diagnostic Data Interpretation",
              "Clinical Laboratory Management",
              "Accreditation Standards & Regulation",
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  border: "1px solid #acc8a2",
                  padding: "20px",
                  background: "#f7f9f8",
                  fontSize: "14px",
                  fontWeight: "500",
                  borderRadius: "8px",
                  textAlign: "center",
                  transition: "all 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#acc8a2";
                  e.currentTarget.style.color = "#fff";
                  e.currentTarget.style.transform = "translateY(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#f7f9f8";
                  e.currentTarget.style.color = "#000";
                  e.currentTarget.style.transform = "translateY(0px)";
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        <div style={fadeRight}>
          <div
            style={{
              width: "250px",
              height: "250px",
              marginBottom: "20px",
              borderRadius: "50%",
              overflow: "hidden",
              boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
            }}
          >
            <img
              src="/Assets/OIP.png"
              alt="Dr. Ayaz Khan"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>

          <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "5px" }}>
            Dr. Ayaz Khan
          </h2>
          <p style={{ color: "#777", fontWeight: "600", marginBottom: "20px" }}>
            Head of Laboratory
          </p>

          <p style={{ lineHeight: "1.9", marginBottom: "25px", color: "#444" }}>
            Dr. Ayaz Ahmed brings more than fifteen years of professional
            experience in clinical diagnostics, laboratory quality systems,
            and advanced automation technologies.
          </p>

          <p style={{ lineHeight: "1.9", marginBottom: "40px", color: "#444" }}>
            His leadership ensures strict adherence to international standards
            of laboratory practice, fostering a culture of precision,
            responsibility, and continuous improvement within the organization.
          </p>

          {/* Academic Qualifications */}
          <div style={{ marginBottom: "50px" }}>
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "700",
                marginBottom: "15px",
                borderBottom: "2px solid #acc8a2",
                paddingBottom: "8px",
                color: "#2d3e28",
              }}
            >
              Academic Qualifications
            </h3>

            <ul style={{ lineHeight: "2", color: "#444", paddingLeft: "20px" }}>
              <li>MBBS</li>
              <li>FCPS (Clinical Pathology)</li>
              <li>Certified Laboratory Quality Manager</li>
              <li>Advanced Training in Laboratory Automation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
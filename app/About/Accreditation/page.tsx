"use client";

export default function AccreditationPage() {
  const certificates = [
    {
      title: "ISO 9001:2015",
      desc: "Quality Management System Certification ensuring high standards in laboratory operations.",
    },
    {
      title: "Government Licensed Lab",
      desc: "Authorized and certified by health regulatory authorities.",
    },
    {
      title: "Clinical Quality Compliance",
      desc: "Adherence to international clinical testing protocols and safety standards.",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "120px 40px",
        background:
          "linear-gradient(135deg,#f3faf6,#ffffff,#e8f5eb)",
        fontFamily: "sans-serif",
      }}
    >
      {/* ================= TITLE ================= */}
      <div style={{ textAlign: "center", marginBottom: "70px" }}>
        <h1
          style={{
            fontSize: "42px",
            fontWeight: "800",
            color: "#1a3d32",
          }}
        >
          Accreditation & Certifications
        </h1>

        <p
          style={{
            marginTop: "15px",
            color: "#4a6b5c",
            fontSize: "18px",
            maxWidth: "750px",
            margin: "15px auto",
          }}
        >
          We maintain strict compliance with international medical standards
          to ensure accurate results and patient safety.
        </p>
      </div>

      {/* ================= CERTIFICATE CARDS ================= */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "35px",
        }}
      >
        {certificates.map((item, index) => (
          <div
            key={index}
            style={{
              background: "white",
              borderRadius: "30px",
              padding: "40px 30px",
              textAlign: "center",
              boxShadow: "0 20px 50px rgba(0,0,0,0.06)",
              border: "1px solid #dfeee7",
              transition: "0.3s",
              position: "relative",
              cursor: "pointer",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-12px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            {/* ===== GOLD SEAL STYLE CIRCLE ===== */}
            <div
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                background:
                  "linear-gradient(135deg,#ffd700,#ffcc33)",
                margin: "0 auto 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "800",
                color: "#7a5c00",
                fontSize: "14px",
              }}
            >
              CERT
            </div>

            <h3
              style={{
                fontSize: "22px",
                fontWeight: "700",
                color: "#1a3d32",
                marginBottom: "15px",
              }}
            >
              {item.title}
            </h3>

            <p
              style={{
                fontSize: "14px",
                color: "#4a6b5c",
                lineHeight: "1.7",
              }}
            >
              {item.desc}
            </p>

            {/* Decorative Bottom Line */}
            <div
              style={{
                width: "60px",
                height: "4px",
                background: "#acc8a2",
                margin: "25px auto 0",
                borderRadius: "10px",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
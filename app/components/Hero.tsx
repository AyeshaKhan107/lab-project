
"use client";

import { Link } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <section
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "80px 8%",
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "#acc8a2",
        gap: "60px",
      }}
    >
      <div style={{ maxWidth: "600px" }}>
        <h1
          style={{
            fontSize: "60px",
            color: "#1a2517",
            fontWeight: "900", 
            lineHeight: "1.2",
            marginBottom: "25px",
          }}
        >
          Your Health Is <br />
          Our Top Priority
        </h1>

        <p
          style={{
            fontSize: "20px",
            color: "#1a2517",
            lineHeight: "1.8",
            opacity: 0.9,
            marginBottom: "35px",
          }}
        >
          At <strong>City Lab</strong>, we deliver modern healthcare with
          experienced doctors, advanced diagnostic tools, and compassionate care.
          Your well-being matters to us — we ensure quality treatment in a safe
          and trusted environment.
        </p>

        <div style={{ display: "flex", gap: "20px" }}>
          <button
            style={{
              padding: "14px 32px",
              background: "#1a2517",
              color: "#acc8a2",
              border: "none",
              borderRadius: "40px",
              cursor: "pointer",
              fontWeight: "700",
              fontSize: "16px",
            }}
          >
           <a href="/Services" style={{ color: "#acc8a2", textDecoration: "none" }}>Explore Services</a>
          </button>

          <button 
            style={{
              padding: "14px 32px",
              background: "transparent",
              border: "2px solid #1a2517",
              borderRadius: "40px",
              cursor: "pointer",
              color: "#1a2517",
              fontWeight: "700",
              fontSize: "16px",
            }}
          >
          <a href="/contact" style={{ color: "#1a2517", textDecoration: "none" }}>
            Contact Us
          </a>
          </button>
        </div>
      </div>
      <div>
        <Image
          src="/Assets/Doctor.png"
          alt="Doctor"
          width={520}
          height={650}
          style={{
            borderRadius: "30px",
            objectFit: "cover",
          }}
        />
      </div>
    </section>
  );
}



"use client";

import { motion } from "framer-motion";
import Link from  "next/link";

export default function LicensePage() {
  const certifications = [
    "ISO 15189 Certified Medical Laboratory",
    "National Health Regulatory Authority Approved",
    "Clinical Pathology Accreditation Board",
    "Molecular Diagnostics Compliance Certification",
    "Quality Control & Safety Management Certified",
  ];

  return (
    <div style={{ fontFamily: "Inter, sans-serif" }}>
      <section
        style={{
          position: "relative",
          height: "100vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          padding: "0 8%",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to right,#0f2a20cc,#1f3a2ecc)",
          }}
        />

        
        <div style={{ zIndex: 2, maxWidth: "600px", color: "#ffffff" }}>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{
                color: "#f5f7f2",
              fontSize: "48px",
              fontWeight: 600,
              lineHeight: 1.2,
            }}
          >
            Certified & Licensed
            <br /> Diagnostic Laboratory
          </motion.h1>

          <p style={{ marginTop: "20px", opacity: 0.85 }}>
            Our laboratory operates under officially recognized
            healthcare authorities, ensuring compliance with national
            and international medical quality standards.
          </p>

          <button
            style={{
              marginTop: "30px",
              padding: "14px 30px",
              background: "#acc8a2",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              color: "#1f3a2e",
              fontWeight: 500,
            }}
          >
          <Link href="/About/Accreditation">
            
            Verify Certifications
            </Link>
            
          </button>
        </div>
        <div
          style={{
            zIndex: 2,
            width: "320px",
            height: "250px",
            overflow: "hidden",
            marginLeft: "auto",
          }}
        >
          <motion.div
            animate={{ y: ["0%", "-100%"] }}
            transition={{
              repeat: Infinity,
              duration: 35,
              ease: "linear",
            }}
          >
            {certifications.concat(certifications).map((item, i) => (
              <div
                key={i}
                style={{
                  padding: "20px",
                  marginBottom: "15px",
                  background: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(10px)",
                  borderRadius: "10px",
                  color: "#ffffff",
                  fontSize: "14px",
                }}
              >
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </section>
<section
  style={{
    padding: "120px 8%",
    background: "#ffffff",
    color: "#1c2e25",
  }}
>
  <div
    style={{
      maxWidth: "1100px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "60px",
      alignItems: "center",
    }}
  >
    <div>
      <span
        style={{
          display: "inline-block",
          padding: "6px 14px",
          background: "#e9efe7",
          borderRadius: "20px",
          fontSize: "13px",
          letterSpacing: "1px",
          marginBottom: "18px",
        }}
      >
        Certified & Approved
      </span>

      <h2
        style={{
          fontSize: "36px",
          fontWeight: 600,
          marginBottom: "20px",
        }}
      >
        Why Our License is Important
      </h2>

      <p
        style={{
          fontSize: "16px",
          lineHeight: "1.8",
          color: "#4a5c53",
        }}
      >
        Our laboratory license means we follow official healthcare
        standards and safety rules. Every test is performed using
        approved equipment, trained staff, and verified procedures.
        This helps us provide accurate reports and ensures complete
        patient safety.
      </p>
    </div>
    <div
      style={{
        background: "#f4f6f3",
        padding: "40px",
        borderRadius: "12px",
      }}
    >
      <h4 style={{ marginBottom: "15px", fontSize: "18px" }}>
        What This Means For You
      </h4>

      <ul style={{ lineHeight: "2", color: "#3e4f46" }}>
        ✔ Accurate and reliable test results<br/>
        ✔ Certified medical professionals<br/>
        ✔ Modern diagnostic equipment<br/>
        ✔ Safe and hygienic procedures<br/>
        ✔ Transparent reporting system<br/>
      </ul>
    </div>
  </div>
</section>




    </div>
  );
}
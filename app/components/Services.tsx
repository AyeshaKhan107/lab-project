"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ServicesPage() {
  const [active, setActive] = useState<number | null>(null);

  const services = [
    {
      title: "General Consultation",
      content:
        "Comprehensive medical consultation with experienced physicians for diagnosis, preventive care, and long-term health management.",
    },
    {
      title: "Advanced Laboratory Testing",
      content:
        "State-of-the-art laboratory equipped for hematology, biochemistry, microbiology, immunology, and pathology diagnostics.",
    },
    {
      title: "Diagnostic Imaging",
      content:
        "Digital X-Ray, Ultrasound, and specialized imaging services with accurate reporting by certified radiologists.",
    },
    {
      title: "Emergency & Urgent Care",
      content:
        "24/7 emergency response team providing immediate medical attention with rapid triage and stabilization.",
    },
  ];

  const labTests = [
    "Complete Blood Count (CBC)",
    "Liver Function Test (LFT)",
    "Kidney Function Test (KFT)",
    "Lipid Profile",
    "Thyroid Panel (TSH, T3, T4)",
    "Blood Glucose & HbA1c",
    "Electrolyte Panel",
    "Urine Complete Examination",
    "COVID-19 PCR & Antigen",
    "Vitamin D & B12 Levels",
  ];

  return (
    <div
      style={{
        background: "#f8fafc",
        minHeight: "100vh",
        padding: "100px 8%",
        fontFamily: "Inter, sans-serif",
        color: "#0f172a",
      }}
    >

      {/* HERO HEADING SECTION */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          maxWidth: "900px",
          position: "relative",
        }}
      >
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          style={{
            fontSize: "48px",
            fontWeight: 600,
            display: "inline-block",
          }}
        >
          Clinical & Laboratory Services
        </motion.h1>

        <motion.div
          initial={{ width: 0}}
          animate={{ width: "120px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            height: "4px",
            background: "#1a2517",
            marginTop: "10px",
            borderRadius: "2px",
          }}
        />

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            marginTop: "25px",
            fontSize: "17px",
            color: "#64748b",
            lineHeight: 1.7,
            maxWidth: "650px",
          }}
        >
          Our medical center offers a comprehensive range of diagnostic and
          clinical services designed to ensure accurate assessment, timely
          intervention, and effective treatment planning.
        </motion.p>
      </motion.div>

    

      <div style={{ marginTop: "70px", maxWidth: "900px" }}>
        {services.map((item, index) => (
          <div
            key={index}
            style={{
              borderBottom: "1px solid #e2e8f0",
              padding: "22px 0",
              cursor: "pointer",
            }}
            onClick={() => setActive(active === index ? null : index)}
          >
            <motion.div
              whileHover={{ x: 6 }}
              transition={{ type: "spring", stiffness: 200 }}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",

              }}
            >
              <h3 style={{ fontSize: "20px", fontWeight: 500 }}>
                {item.title}
              </h3>

              <span style={{ fontSize: "20px", color: "#0ea5a4" }}>
                {active === index ? "-" : "+"}
              </span>
            </motion.div>

            {active === index && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  marginTop: "15px",
                  color: "#64748b",
                  lineHeight: 1.7,
            marginLeft: "clamp(30px, 10vw, 120px)",

                }}
              >
                {item.content}
              </motion.p>
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: "90px" }}>
        <h2 style={{ fontSize: "32px", fontWeight: 600 }}>
          Diagnostic Laboratory Tests
        </h2>

        <p
          style={{
            marginTop: "15px",
            color: "#64748b",
            maxWidth: "800px",
            lineHeight: 1.7,
          }}
        >
          Our laboratory operates with advanced analyzers and strict quality
          control protocols to deliver reliable and precise test results.
        </p>

        <div
          style={{
            marginTop: "40px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {labTests.map((test, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 200 }}
              style={{
                background: "#ffffff",
                padding: "20px",
                borderRadius: "12px",
                border: "2px solid #1a2517",
                cursor: "pointer",
                fontWeight: 500,
              }}
            >
              {test}
            </motion.div>
          ))}
        </div>
      </div>

      <div
        style={{
          marginTop: "90px",
          padding: "60px",
          position: "relative",
          borderRadius: "20px",
          overflow: "hidden",
          color: "#ffffff",
          textAlign: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url('/Assets/image2.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(30%)",
            zIndex: -1,
          }}
        />

        <h2 style={{ fontSize: "28px", fontWeight: 700 }}>
          Explore Our Medical Departments
        </h2>

        <p
          style={{
            marginTop: "15px",
            maxWidth: "700px",
            marginLeft: "auto",
            marginRight: "auto",
            opacity: 0.85,
            fontSize: "16px",
            lineHeight: "28px",
            color: "black",
          }}
        >
          Our specialized departments including Radiology and Clinical
          Laboratory provide advanced diagnostic solutions with modern
          equipment, expert supervision and fast digital reporting.
        </p>

        <div style={{ marginTop: "30px" }}>
          <Link href="/departments">
            <button
              style={{
                padding: "12px 28px",
                background: "#acc8a2",
                border: "none",
                borderRadius: "12px",
                fontSize: "16px",
                fontWeight: 600,
                cursor: "pointer",
                color: "#000",
                transition: "0.3s ease",
              }}
            >
              View All Departments →
            </button>
          </Link>
        </div>
      </div>

    </div>
  );
}
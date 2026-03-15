"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  FaMicroscope,
  FaVials,
  FaXRay,
  FaBacterium,
  FaTint,
  FaClinicMedical,
  FaUserMd,
  FaFileMedical,
} from "react-icons/fa";
const facilities = [
  { name: "Advanced Diagnostic Lab", icon: FaMicroscope },
  { name: "Pathology Services", icon: FaVials },
  { name: "Radiology & Imaging", icon: FaXRay },
  { name: "Microbiology Unit", icon: FaBacterium },
  { name: "Blood Analysis Lab", icon: FaTint },
  { name: "Clinical Testing Facility", icon: FaClinicMedical },
];

export default function LabFacilities() {
  return (
    <div style={{ background: "#f9fafb" }}>

      {/* HERO */}

      <section style={{ padding: "120px 8% 80px" }}>
        <h1
          style={{
            fontSize: "42px",
            fontWeight: 800,
            textAlign: "center",
            color: "#1a2517",
          }}
        >
          Modern Clinical Facilities
        </h1>

        <p
          style={{
            maxWidth: "650px",
            margin: "20px auto 0",
            textAlign: "center",
            color: "#6b7280",
            lineHeight: 1.7,
          }}
        >
          Equipped with advanced medical technologies and expert professionals,
          our clinic ensures precision diagnostics and complete patient safety.
        </p>
      </section>

      {/*  FACILITY  */}

      <section style={{ padding: "60px 8%" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
            gap: "28px",
          }}
        >
          {facilities.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 200 }}
                style={{
                  background: "rgba(255,255,255,0.7)",
                  backdropFilter: "blur(10px)",
                  padding: "30px",
                  borderRadius: "20px",
                  border: "1px solid #e5e7eb",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    margin: "0 auto 18px",
                    borderRadius: "16px",
                    background: "#1a2517",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#acc8a2",
                  }}
                >
                  <Icon size={26} />
                </div>

                <h3
                  style={{
                    fontWeight: 600,
                    fontSize: "18px",
                    color: "#111827",
                  }}
                >
                  {item.name}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </section>

   <section style={{ padding: "120px 8%" }}>
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
      gap: "60px",
      justifyItems: "center",
    }}
  >
    {[
      {
        title: "Advanced Diagnostic Center",
        img: "/Assets/diagnostic.png",
        desc: "Automated laboratory systems delivering precise & rapid analysis.",
      },
      {
        title: "Strict Hygiene Standards",
        img: "/Assets/hygiene.png",
        desc: "International sterilization protocols ensuring patient safety.",
      },
    ].map((item, i) => (
      <div
        key={i}
        style={{
          textAlign: "center",
        }}
      >
    
        <div
          style={{
            width: "280px",
            height: "280px",
            borderRadius: "50%",
            overflow: "hidden",
            boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
            transition: "all 0.4s ease",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow =
              "0 35px 80px rgba(0,0,0,0.25)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow =
              "0 25px 60px rgba(0,0,0,0.15)";
          }}
        >
          <Image
            src={item.img}
            alt={item.title}
            width={280}
            height={280}
            style={{ objectFit: "cover" }}
          />
        </div>
        <div style={{ marginTop: "25px" }}>
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "700",
              color: "#1a2517",
            }}
          >
            {item.title}
          </h3>

          <p
            style={{
              marginTop: "10px",
              fontSize: "14px",
              color: "#696360",
              maxWidth: "280px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            {item.desc}
          </p>
        </div>
      </div>
    ))}
  </div>
</section>

      {/* ================= SAFETY SECTION (MINIMAL MODERN) ================= */}

      <section style={{ padding: "100px 8%", background: "white" }}>
  <h2
    style={{
      textAlign: "center",
      fontSize: "32px",
      fontWeight: 800,
      marginBottom: "60px",
      color: "#1a2517",
    }}
  >
    Safety & Infection Control
  </h2>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
      gap: "30px",
    }}
  >
    {[
      {
        icon: FaFileMedical,
        title: "Regular Disinfection",
        desc: "Clinic spaces sanitized multiple times daily.",
      },
      {
        icon: FaTint,
        title: "Sterile Equipment",
        desc: "All instruments sterilized with certified systems.",
      },
      {
        icon: FaUserMd,
        title: "Professional Staff",
        desc: "Medical experts trained in infection control protocols.",
      },
    ].map((item, i) => {
      const Icon = item.icon;
      const isMiddle = i === 1;

      return (
        <motion.div
          key={i}
          whileHover={{ y: -8 }}
          transition={{ duration: 0.3 }}
          style={{
            padding: "35px",
            borderRadius: "22px",
            background: isMiddle ? "#1a2517" : "#ffffff",
            color: isMiddle ? "#ffffff" : "#97b08d",
            border: isMiddle ? "1px solid #acc8a2" : "1px solid #1a2517",
            boxShadow: isMiddle
              ? "0 20px 50px rgba(0,0,0,0.2)"
              : "0 10px 30px rgba(0,0,0,0.05)",
            transform: isMiddle ? "scale(1.05)" : "scale(1)",
            transition: "0.3s ease",
          }}
        >
          <Icon
            size={30}
            color={isMiddle ? "#acc8a2" : "#1a2517"}
          />

          <h3
            style={{
              marginTop: "18px",
              fontWeight: 700,
              fontSize: "20px",
            }}
          >
            {item.title}
          </h3>

          <p
            style={{
              marginTop: "12px",
              color: isMiddle ? "#cbd5e1" : "#6b7280",
              lineHeight: "24px",
            }}
          >
            {item.desc}
          </p>
        </motion.div>
      );
    })}
  </div>
</section>
    </div>
  );
}









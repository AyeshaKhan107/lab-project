
"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function HomePage() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navLink = {
    color: "#f5f7f2",
    fontWeight: 500,
    textDecoration: "none",
    fontFamily: "Poppins, sans-serif",
    padding: "6px 0",
    cursor: "pointer",
    transition: "0.3s",
  };

  const dropdownItem = {
    display: "block",
    padding: "10px 20px",
    fontSize: "14px",
    color: "#1a2517",
    textDecoration: "none",
    transition: "0.3s",
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        height: "75px",
        background: "rgba(31,45,27,0.95)",
        backdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 60px",
        boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
        zIndex: 1000,
      }}
    >
      {/* LOGO */}
      <Link href="/" style={{ textDecoration: "none" }}>
        <span
          style={{
            fontSize: "24px",
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "1px",
          }}
        >
          City Lab
        </span>
      </Link>

      <div
        style={{
          display: "flex",
          gap: "35px",
          alignItems: "center",
        }}
      >
        <Link href="/" style={navLink}>
          Home
        </Link>

        {/* ABOUT */}
        <div
          style={{ position: "relative" }}
          onMouseEnter={() => setAboutOpen(true)}
          onMouseLeave={() => setAboutOpen(false)}
        >
          <span style={navLink}>About Us ▾</span>

          <AnimatePresence>
            {aboutOpen && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                style={{
                  position: "absolute",
                  top: "45px",
                  left: "-20px",
                  width: "230px",
                  background: "rgba(255,255,255,0.98)",
                  borderRadius: "14px",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                  padding: "15px 0",
                }}
              >
                {[
                  { name: "Mission & Vision", href: "/About/Mission&Vision" },
                  { name: "Head of Lab", href: "/About/Staff" },
                  { name: "Facilities", href: "/About/Facilities" },
                  { name: "Technology & Equipment", href: "/About/Technology" },
                  { name: "Accreditation", href: "/About/Accreditation" },
                ].map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    style={dropdownItem}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#f3f6f2")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }
                  >
                    {item.name}
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* SERVICES */}
        <div
          style={{ position: "relative" }}
          onMouseEnter={() => setServicesOpen(true)}
          onMouseLeave={() => setServicesOpen(false)}
        >
          <span style={navLink}>Services ▾</span>

          <AnimatePresence>
            {servicesOpen && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                style={{
                  position: "absolute",
                  top: "45px",
                  left: "-20px",
                  width: "230px",
                  background: "rgba(255,255,255,0.98)",
                  borderRadius: "14px",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                  padding: "15px 0",
                }}
              >
                <Link
                  href="/Services"
                  style={dropdownItem}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#f3f6f2")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  All Services
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Link href="/Contact" style={navLink}>
          Contact
        </Link>

        {/* BUTTON */}
        <Link href="/Appointment">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: "10px 22px",
              borderRadius: "30px",
              border: "none",
              background: "linear-gradient(135deg,#acc8a2,#8fbf8b)",
              color: "#1a2517",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 6px 18px rgba(172,200,162,0.4)",
            }}
          >
            Book an Appointment
          </motion.button>
        </Link>
      </div>
    </motion.nav>
  );
}








"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function StickyStatus() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const currentHour = now.getHours();

      if (currentHour >= 8 && currentHour < 24) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    checkStatus();

    // Auto update 
    const interval = setInterval(checkStatus, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        right: "20px",
        bottom: "20px",
        zIndex: 9999,
      }}
    >
      <Link href="/Contact">
        <div
          style={{
            backgroundColor: isOpen ? "#1a2517" : "#8b0000",
            color: "#ffffff",
            padding: "14px 22px",
            borderRadius: "50px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
            fontWeight: "600",
            fontSize: "14px",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.05)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "scale(1)")
          }
        >
          {isOpen ? "🟢 Open Now" : "🔴 Closed (Opens 8 AM)"}
        </div>
      </Link>
    </div>
  );
}
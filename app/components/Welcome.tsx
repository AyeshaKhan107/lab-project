'use client';

import { useState, useEffect } from "react";
import Link from "next/link";

export default function FullProfilePage() {

  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(135deg, #1e5a8e 0%, #4a90e2 25%, #f5f7f2 65%, #ffffff 100%)',
        padding: '3rem 2rem',
        color: '#1a2517',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >

      {/* ================= WELCOME POPUP ================= */}

      {showWelcome && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            animation: "fadeIn 0.4s ease",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "2.5rem",
              borderRadius: "20px",
              textAlign: "center",
              boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
              maxWidth: "400px",
            }}
          >
            <h2 style={{ marginBottom: "1rem", color: "#1e5a8e" }}>
              👋 Welcome to City Clinics
            </h2>

            <p style={{ color: "#444", fontSize: "1rem" }}>
              We provide professional healthcare & laboratory services.
            </p>
          </div>
        </div>
      )}

      {/* ================= ANIMATION STYLE ================= */}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        button {
          cursor: pointer;
          transition: all 0.3s ease;
        }
      `}</style>

      {/* HERO CARD SECTION*/}

      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto 3rem',
          background: 'white',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          minHeight: '520px',
        }}
      >

         {/* LEFT SIDE  */}
        <div
          style={{
            backgroundImage: 'url(/clinic-bg.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'relative',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            padding: '2rem',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(135deg, rgba(30,90,142,0.35), rgba(74,144,226,0.15))',
            }}
          />

          <div
            style={{
              position: 'relative',
              zIndex: 10,
              background: 'rgba(255,255,255,0.97)',
              borderRadius: '16px',
              padding: '1.5rem',
              boxShadow: '0 15px 40px rgba(0,0,0,0.25)',
              textAlign: 'center',
              maxWidth: '200px',
              width: '100%',
            }}
          >
            <div
              style={{
                width: '160px',
                height: '200px',
                margin: '0 auto 1rem',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '3px solid #4a90e2',
              }}
            >
              <img
                src="/Assets/dr.png"
                alt="Dr"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>
              Dr. Ayaz Khan
            </h3>

            <p style={{ fontSize: '0.85rem', color: '#4a90e2', fontWeight: '600' }}>
              Head of Laboratory
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div
          style={{
            padding: '3rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundColor: '#fafbfc',
          }}
        >
          <h1 style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '1rem' }}>
            City Clinics Lab
          </h1>

          <p style={{ marginBottom: '2rem' }}>
            Professional laboratory services with advanced diagnostic technology.
          </p>
<Link href="/Appointment">
          <button
            style={{
              background: 'linear-gradient(135deg,#1e5a8e,#4a90e2)',
              color: 'white',
              border: 'none',
              padding: '1rem',
              borderRadius: '12px',
              fontWeight: '600',
              boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
            }}
          >
            Schedule Appointment
          </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
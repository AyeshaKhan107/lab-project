"use client";

import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      style={{
        position: "relative",
        width: "100%",
        padding: "100px 60px 60px",
        marginTop: "120px",
        color: "white",
        fontFamily: "Arial, sans-serif",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.82)",
        }}
      />

      <div style={{ position: "relative", maxWidth: "1300px", margin: "auto" }}>
        {/* GRID SECTION */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "60px",
            paddingBottom: "60px",
            borderBottom: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <div>
            <h2 style={headingStyle}>City Lab Clinic</h2>
            <p style={{ color: "#cccccc", lineHeight: "1.9", fontSize: "15px" }}>
              Providing accurate diagnostics with advanced laboratory
              technology and trusted healthcare professionals.
            </p>

            <div style={{ marginTop: "25px", lineHeight: "2" }}>
              <p style={infoStyle}>
                <a
                  href="mailto:citylab@gmail.com"
                  style={{ color: "#cccccc", textDecoration: "none" }}
                  onMouseOver={(e) => {
                    const target = e.target as HTMLElement;
                    target.style.color = "#ffa500";
                  }}
                  onMouseOut={(e) => {
                    const target = e.target as HTMLElement;
                    target.style.color = "#cccccc";
                  }}
                >
                  <FaEnvelope /> citylab@gmail.com
                </a>
              </p>
              <p style={infoStyle}>
                <FaPhoneAlt /> +92 3175585358
              </p>
              <p style={infoStyle}>
                <FaMapMarkerAlt /> Hazara Road near Yum Bakers, Hassan Abdal
              </p>
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h3 style={subHeadingStyle}>Our Services</h3>
            <FooterLink href="/tests" text="Test Directory" />
            <FooterLink href="/packages" text="Health Packages" />
            <FooterLink href="/reports" text="Online Reports" />
            <FooterLink href="/home-sampling" text="Home Sampling" />
          </div>

          {/* INFORMATION */}
          <div>
            <h3 style={subHeadingStyle}>Information</h3>
            <FooterLink href="/about" text="About Us" />
            <FooterLink href="/technology" text="Technology & Equipment" />
            <FooterLink href="/accreditation" text="Accreditation" />
            <FooterLink href="/contact" text="Contact Us" />
          </div>

          {/* POLICIES */}
          <div>
            <h3 style={subHeadingStyle}>Policies</h3>
            <FooterLink href="/privacy" text="Privacy Policy" />
            <FooterLink href="/terms" text="Terms & Conditions" />
            <FooterLink href="/disclaimer" text="Disclaimer" />
            <FooterLink href="/quality" text="Quality Assurance" />
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            marginTop: "30px",
            fontSize: "14px",
            color: "#aaaaaa",
          }}
        >
          <p>© 2026 City Lab Clinic. All Rights Reserved.</p>

          <div style={{ display: "flex", gap: "25px" }}>
            <a href="/terms" style={bottomLink}>Terms</a>
            <a href="/privacy" style={bottomLink}>Privacy</a>
            <a href="/contact" style={bottomLink}>Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// --------- FOOTER LINK COMPONENT ----------
function FooterLink({ href, text }: { href: string; text: string }) {
  return (
    <a
      href={href}
      style={{
        display: "block",
        marginBottom: "12px",
        color: "#cccccc",
        textDecoration: "none",
        fontSize: "15px",
        transition: "0.3s",
      }}
      onMouseOver={(e) => {
        const target = e.target as HTMLElement;
        target.style.color = "#ffa500";
      }}
      onMouseOut={(e) => {
        const target = e.target as HTMLElement;
        target.style.color = "#cccccc";
      }}
    >
      {text}
    </a>
  );
}

// --------- STYLES ----------
const headingStyle = {
  fontSize: "24px",
  marginBottom: "20px",
  fontWeight: "bold",
  borderBottom: "2px solid #6e4d10",
  display: "inline-block",
  paddingBottom: "8px",
};

const subHeadingStyle = {
  fontSize: "18px",
  marginBottom: "20px",
  borderBottom: "2px solid #604514",
  display: "inline-block",
  paddingBottom: "6px",
};

const infoStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  color: "#cccccc",
};

const bottomLink = {
  color: "#aaaaaa",
  textDecoration: "none",
};
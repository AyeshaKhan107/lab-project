"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Link, Radius } from "lucide-react";

export default function Departments() {
  const [selected, setSelected] = useState("All");

  const departments = [
    {
      name: "Radiology Department",
      category: "Imaging",
      img: "/Assets/radiology.png",
      desc: "Advanced MRI, CT Scan, Digital X-Ray and Ultrasound services with high precision imaging for accurate diagnosis.",
    },
    {
      name: "Clinical Laboratory",
      category: "Lab",
      img: "/Assets/clinical.png",
      desc: "Comprehensive blood tests, hormonal testing, allergy screening and microbiology diagnostics with fast reporting.",
    },
  ];

  const filtered =
    selected === "All"
      ? departments
      : departments.filter((d) => d.category === selected);

  return (
    <div style={{ background: "#ffffff", color: "#000" }}>

      <section style={{ padding: "100px 60px" }}>
        <h1 style={{ fontSize: "52px", fontWeight: 700 }}>
          Our Medical Departments
        </h1>

        <p style={{ maxWidth: "800px", marginTop: "20px", fontSize: "18px", lineHeight: "32px" }}>
          City Clinics provides advanced diagnostic departments including
          radiology imaging and clinical laboratory services. We combine
          modern medical technology with expert professionals to ensure
          accurate results and patient-centered care.
        </p>

        {/* Dropdown */}
        <div style={{ marginTop: "40px" }}>
          <select
            onChange={(e) => setSelected(e.target.value)}
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            <option value="All">All Departments</option>
            <option value="Imaging">Radiology</option>
            <option value="Lab">Laboratory</option>
          </select>
        </div>
      </section>

      
      <section style={{ padding: "60px", minHeight: "120vh" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: "40px",
          }}
        >
          {filtered.map((dept, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              style={{
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 15px 40px rgba(0,0,0,0.06)",
                padding: "20px",
                background: "#f9fafb",
              }}
            >
              <Image
                src={dept.img}
                alt={dept.name}
                width={500}
                height={300}
                style={{ borderRadius: "16px" }}
              />

              <h2 style={{ marginTop: "20px", fontSize: "22px" }}>
                {dept.name}
              </h2>

              <p style={{ marginTop: "10px", opacity: 0.8, lineHeight: "26px" }}>
                {dept.desc}
              </p>

              
              <button
                style={{
                  marginTop: "20px",
                  padding: "10px 18px",
                  background: "#acc8a2",
                  border: "none",
                  borderRadius: "8px",
                  color: "#000",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Book Appointment
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      
      <section style={{ padding: "120px 60px" }}>

        <div style={{ maxWidth: "1100px" }}>
          <h2 style={{ fontSize: "36px", fontWeight: 700 }}>
            About Our Diagnostic Services
          </h2>

          <p style={{ marginTop: "20px", fontSize: "18px", lineHeight: "34px", opacity: 0.85 }}>
            Our departments operate with international healthcare standards.
            Every diagnostic test and imaging scan is performed using modern
            equipment under supervision of certified medical specialists.
            We ensure accuracy, patient safety and confidential reporting.
          </p>

          <p style={{ marginTop: "15px", fontSize: "18px", lineHeight: "34px", opacity: 0.85 }}>
            Results are processed digitally and delivered quickly through our
            secure system. Patients can access reports online or receive
            direct consultation after testing.
          </p>
        </div>

        {/* SERVICES */}
        <div style={{ marginTop: "80px" }}>
          <h2 style={{ fontSize: "32px", fontWeight: 700 }}>
            Our Services
          </h2>

          <ul style={{ marginTop: "20px", fontSize: "18px", lineHeight: "38px" }}>
            ✔ Advanced MRI & CT Scan Imaging<br/>
            ✔ Digital X-Ray & Ultrasound<br/>
            ✔ Complete Blood & Biochemistry Testing<br/>
            ✔ Hormone & Thyroid Analysis<br/>
            ✔ Allergy & Immunology Screening<br/>
            ✔ Microbiology & Infection Testing<br/>
            ✔ Fast Digital Reporting<br/>
            ✔ Specialist Review After Results<br/>
          </ul>
        </div>

        
        <div style={{ marginTop: "100px" }}>
          <h2 style={{ fontSize: "32px", fontWeight: 700 }}>
            Why Choose City Clinics?
          </h2>

          <div
            style={{
              marginTop: "30px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
              gap: "30px",
              border: "30px ",


            }}
          >
                
            <div style={{ background: "#f8fafc", padding: "30px", borderRadius: "16px",      
                border: "3px solid #1a2517",

             }}>
              <h3>Advanced Technology</h3>
              <p style={{ marginTop: "10px", opacity: 0.8 }}>
                Modern machines ensure accurate diagnostic results with high efficiency.
              </p>
            </div>

            <div style={{ background: "#f8fafc", padding: "30px", borderRadius: "16px" ,
                border: "3px solid #1a2517",

            }}>
              <h3>Expert Specialists</h3>
              <p style={{ marginTop: "10px", opacity: 0.8 }}>
                Experienced doctors and certified technicians supervise every procedure.
              </p>
            </div>

            <div style={{ background: "#f8fafc", padding: "30px", borderRadius: "16px",
                border: "3px solid #1a2517",

             }}>
              <h3> Fast & Secure Reporting</h3>
              <p style={{ marginTop: "10px", opacity: 0.8 }}>
                Reports delivered quickly via secure digital system.
              </p>
            </div>
          </div>
        </div>

        {/* PROCESS */}
        <div style={{ marginTop: "100px" }}>
          <h2 style={{ fontSize: "32px", fontWeight: 700 }}>
            Our Testing Process
          </h2>

          <div style={{ marginTop: "20px", fontSize: "18px", lineHeight: "36px" }}>
            1. Book Appointment Online or Visit Center
            <br />
            2. Sample Collection / Imaging Procedure  
            <br />
            3. Test Processing in Advanced Laboratory  
            <br />
            4. Doctor Reviews Results  
            <br />
            5. Report Delivered Securely  
          </div>
        </div>
      </section>
      <section
      style={{
  padding: "120px 60px 60px 60px",
  background: "#0f172a",
  color: "white",
  margin: "0",
}}
      >
        <h2 style={{ fontSize: "40px", fontWeight: 600}}>
          Need Consultation?
        </h2>

        <p style={{ maxWidth: "700px", marginTop: "20px", opacity: 0.8, lineHeight: "32px" }}>
          Book a consultation with our specialists today. Our medical team
          reviews patient history, diagnostic results and provides
          personalized treatment guidance. We offer both in-person and
          priority appointment services.
        </p>

        <button
          style={{
            marginTop: "30px",
            padding: "14px 30px",
            background: "#acc8a2",
            border: "none",
            borderRadius: "10px",
            color: "#000",
            fontSize: "16px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >

            Contact Us
        </button>
    
        

      </section>
    </div>
  );
}
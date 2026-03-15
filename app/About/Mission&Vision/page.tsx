// "use client";

// import Link from "next/link";
// import { FaEye, FaBullseye } from "react-icons/fa";

// export default function AboutPage() {
//   return (
//     <div className="min-h-screen bg-[#f8f7f4] text-[#1a2517] scroll-smooth">

//       {/* ================= NAVBAR ================= */}
//       <nav className="sticky top-0 z-50 border-b border-[#e0dcd7] bg-white/80 backdrop-blur-md">
//         <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
//           <h1 className="text-xl font-bold tracking-wide">
//             City Clinics Laboratory
//           </h1>

//           <div className="hidden md:flex gap-8 items-center text-sm font-medium">
//             <a href="#about" className="hover:text-[#acc8a2] transition">About</a>
//             <a href="#vision" className="hover:text-[#acc8a2] transition">Vision</a>
//             <a href="#mission" className="hover:text-[#acc8a2] transition">Mission</a>
//             <a href="#contact" className="hover:text-[#acc8a2] transition">Contact</a>
//           </div>
//         </div>
//       </nav>

    
//       <main className="max-w-6xl mx-auto px-6 py-24">

        
//         <section id="about" className="mb-32 text-center">
//           <span className="text-sm font-semibold uppercase tracking-widest text-[#acc8a2]">
//             About Us
//           </span>

//           <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8">
//             Who We Are
//           </h2>

//           <p className="text-lg max-w-3xl mx-auto leading-relaxed text-gray-700">
//             City Clinics Laboratory is a modern diagnostic facility dedicated 
//             to delivering precise, reliable, and timely medical test results. 
//             With advanced laboratory technology and a team of experienced 
//             professionals, we support physicians and patients in making 
//             informed healthcare decisions with confidence.
//           </p>
//         </section>

// {/* -------- Vision & Mission Combined -------- */}
// <section className="mb-32">
//   <div className="text-center mb-16">
//     <span className="text-sm font-semibold uppercase tracking-widest text-[#acc8a2]">
//       Our Foundation
//     </span>
//     <h2 className="text-4xl md:text-5xl font-bold mt-4">
//       Vision & Mission
//     </h2>
//   </div>

//   <div className="grid md:grid-cols-2 gap-12">

//     {/* Vision Card */}
//     <div className="group bg-gradient-to-br from-[#eef6ec] to-white p-12 rounded-3xl border border-[#e0dcd7] shadow-md hover:shadow-2xl transition duration-500 hover:-translate-y-2 w-50">
      
//       <div className="flex items-center gap-5 mb-8">
//         <div className="bg-[#acc8a2] p-5 rounded-2xl text-white shadow-md group-hover:scale-110 transition duration-300">
//         </div>
//         <h3 className="text-3xl font-bold">Our Vision</h3>
//       </div>

//       <p className="text-lg leading-8 text-gray-700 text-justify">
//         To be the most trusted and innovative diagnostic laboratory in the 
//         region, known for excellence, precision, and compassionate service. 
//         We aim to elevate healthcare standards by combining advanced 
//         laboratory technology with expert medical insight and 
//         patient-centered care.
//       </p>
//     </div>


    
//     <div className="group bg-white p-12 rounded-3xl border border-[#e0dcd7] shadow-md hover:shadow-2xl transition duration-500 hover:-translate-y-2">
      
//       <div className="flex items-center gap-5 mb-8">
//         <div className="bg-[#1a2517] p-5 rounded-2xl text-white shadow-md group-hover:scale-110 transition duration-300">
          
//         </div>
//         <h3 className="text-3xl font-bold">Our Mission</h3>
//       </div>

//       <p className="text-lg leading-8 text-gray-700 text-justify">
//         To provide comprehensive, accurate, and affordable diagnostic 
//         testing services supported by advanced laboratory systems and 
//         highly skilled professionals. We are committed to maintaining 
//         the highest standards of quality, safety, integrity, and 
//         patient-focused healthcare excellence.
//       </p>
//     </div>

//   </div>
// </section>





//         {/* -------- Core Values -------- */}
//         <section className="pt-24 border-t border-[#e0dcd7]">
//           <div className="text-center mb-16">
//             <span className="text-sm font-semibold uppercase tracking-widest text-[#acc8a2]">
//               Core Values
//             </span>
//             <h2 className="text-4xl md:text-5xl font-bold mt-4">
//               What We Stand For
//             </h2>
//           </div>

//           <div className="grid md:grid-cols-3 gap-10">
//             {[
//               {
//                 title: "Accuracy",
//                 desc: "Delivering precise and dependable laboratory results through strict quality control procedures.",
//               },
//               {
//                 title: "Integrity",
//                 desc: "Maintaining transparency, confidentiality, and the highest ethical standards in all operations.",
//               },
//               {
//                 title: "Excellence",
//                 desc: "Continuously improving through innovation, technology, and adherence to global best practices.",
//               },
//             ].map((item, i) => (
//               <div
//                 key={i}
//                 className="bg-white p-8 rounded-2xl border border-[#e0dcd7] hover:shadow-2xl transition duration-300"
//               >
//                 <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
//                 <p className="text-gray-600 leading-relaxed">{item.desc}</p>
//               </div>
//             ))}
//           </div>
//         </section>

//       </main>
//       <section>

//         <div className="max-w-4xl mx-auto space-y-6">
         
//           <Link href="/appointment">
//             <button className="mt-6 px-10 py-4 rounded-xl bg-[#acc8a2] text-[#1a2517] font-semibold hover:bg-white transition duration-300 shadow-lg hover:scale-105">
//               Book Appointment
//             </button>
//           </Link>
//         </div>
//       </section>


//     </div>
//   );
// }



"use client";

import Link from "next/link";
import { FaEye, FaBullseye } from "react-icons/fa";

export default function AboutPage() {
  return (
    <div style={{ background: "#f8f7f4", color: "#1a2517", minHeight: "100vh" }}>

      {/* ================= MAIN CONTENT ================= */}
      <main
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "120px 24px 60px 24px",
        }}
      >

        {/* ABOUT SECTION */}
        <section id="about" style={{ textAlign: "center", marginBottom: "120px" }}>
          <span style={{ fontSize: "13px", letterSpacing: "3px", color: "#acc8a2" }}>
            ABOUT US
          </span>

          <h2 style={{ fontSize: "42px", margin: "20px 0", fontWeight: "700" }}>
            Who We Are
          </h2>

          <p
            style={{
              maxWidth: "800px",
              margin: "0 auto",
              fontSize: "18px",
              lineHeight: "1.8",
              color: "#444",
            }}
          >
            City Clinics Laboratory is a modern diagnostic facility dedicated to delivering
            precise, reliable, and timely medical test results. With advanced laboratory
            technology and a professional medical team, we ensure accuracy and patient-centered care.
          </p>
        </section>

        {/* ================= VISION & MISSION ================= */}
        <section style={{ marginBottom: "120px" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <span style={{ fontSize: "13px", letterSpacing: "3px", color: "#acc8a2" }}>
              FOUNDATION
            </span>

            <h2 style={{ fontSize: "40px", marginTop: "15px", fontWeight: "700" }}>
              Vision & Mission
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              gap: "40px",
            }}
          >
            {/* Vision Card */}
            <div
              style={{
                background: "linear-gradient(to bottom right,#eef6ec,#ffffff)",
                padding: "40px",
                borderRadius: "24px",
                border: "1px solid #e0dcd7",
                boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                  marginBottom: "25px",
                }}
              >
                <div
                  style={{
                    background: "#acc8a2",
                    padding: "12px",
                    borderRadius: "14px",
                    color: "white",
                  }}
                >
                  <FaEye size={24} />
                </div>

                <h3 style={{ fontSize: "24px", fontWeight: "600" }}>
                  Our Vision
                </h3>
              </div>

              <p style={{ fontSize: "16px", lineHeight: "1.8", color: "#555" }}>
                To be the most trusted and innovative diagnostic laboratory known for precision,
                excellence, and patient-focused service through advanced medical technology.
              </p>
            </div>

            {/* Mission Card */}
            <div
              style={{
            
                background: "linear-gradient(to bottom right,#eef6ec,#ffffff)",

                padding: "40px",
                borderRadius: "24px",
                border: "1px solid #e0dcd7",
                boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                  marginBottom: "25px",
                }}
              >
                <div
                  style={{
                    background: "#acc8a2",
                    padding: "12px",
                    borderRadius: "14px",
                    color: "white",
                  }}
                >
                  <FaBullseye size={24} />
                </div>

                <h3 style={{ fontSize: "24px", fontWeight: "600" }}>
                  Our Mission
                </h3>
              </div>

              <p style={{ fontSize: "16px", lineHeight: "1.8", color: "#555" }}>
                To provide accurate, affordable, and comprehensive diagnostic services
                while maintaining high standards of quality, integrity, and patient safety.
              </p>
            </div>
          </div>
        </section>

        {/* ================= CORE VALUES ================= */}
        <section style={{ textAlign: "center" }}>
          <h2
            style={{
              fontSize: "36px",
              marginBottom: "60px",
              fontWeight: "700",
            }}
          >
            Core Values
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
              gap: "30px",
            }}
          >
            {[
              { title: "Accuracy", desc: "Precise results with strict quality control." },
              { title: "Integrity", desc: "Transparency and ethical medical practices." },
              { title: "Excellence", desc: "Continuous improvement through innovation." },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  background: "#ffffff",
                  padding: "30px",
                  borderRadius: "20px",
                  border: "1px solid #1a2517",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.04)",
                }}
              >
                <h3 style={{ fontSize: "22px", marginBottom: "12px" }}>
                  {item.title}
                </h3>

                <p style={{ fontSize: "15px", color: "#555", lineHeight: "1.6" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* ================= BUTTON ================= */}
      <div style={{ textAlign: "center", padding: "60px 0" }}>
        <Link href="/Appointment">
          <button
            style={{
              padding: "16px 40px",
              borderRadius: "14px",
              background: "#acc8a2",
              border: "none",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              color : "#1a2517",
            
            }}
          >
            Book Appointment
          </button>
        </Link>
      </div>

    </div>
  );
}
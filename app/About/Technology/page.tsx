'use client';
import Link from 'next/link';
import { Zap, Cpu, Monitor, Wifi, Database, Shield, Users, TrendingUp, Gauge, Cog, Lock, Cloud, BookOpen, Award, Briefcase, Settings } from 'lucide-react'

export default function TechnologyPage() {
  const technologies = 
  
    [
  {
    id: 1,
    title: "Lab Infrastructure",
    description: "Advanced diagnostic equipment",
    icon: Cpu,
    specs: [
      { label: "Machines", value: "Automated Biochemistry & Hematology Analyzers" },
      { label: "Accuracy", value: "High Precision Testing" },
      { label: "Technology", value: "Digital Report Generation" },
      { label: "Performance", value: "Fast & Reliable Results" },
    ],
  },
  {
    id: 2,
    title: "Network & Reporting",
    description: "Fast digital report system",
    icon: Wifi,
    specs: [
      { label: "Report Delivery", value: "Online & SMS Based Reports" },
      { label: "System", value: "Cloud Connected Lab Database" },
      { label: "Access", value: "Secure Patient Portal" },
      { label: "Speed", value: "Instant Report Processing" },
    ],
  },
  {
    id: 3,
    title: "Data Management",
    description: "Secure patient record system",
    icon: Database,
    specs: [
      { label: "Records", value: "Digital Patient History Storage" },
      { label: "Backup", value: "Daily Secure Cloud Backup" },
      { label: "Privacy", value: "Encrypted Medical Data" },
      { label: "Access", value: "Authorized Staff Only" },
    ],
  },
  {
    id: 4,
    title: "Security & Hygiene",
    description: "Safe & clean environment",
    icon: Shield,
    specs: [
      { label: "Sterilization", value: "Medical Equipment Sterilized Daily" },
      { label: "Safety", value: "Trained Lab Technicians" },
      { label: "Compliance", value: "Health & Safety Standards Followed" },
      { label: "Monitoring", value: "24/7 Facility Supervision" },
    ],
  },
  {
    id: 5,
    title: "Diagnostic Services",
    description: "Comprehensive lab testing",
    icon: Monitor,
    specs: [
      { label: "Tests", value: "Blood Test, X-Ray, Ultrasound, ECG" },
      { label: "Reports", value: "Detailed & Accurate Results" },
      { label: "Processing", value: "Same-Day Reports (Most Tests)" },
      { label: "Quality", value: "Professional Lab Analysis" },
    ],
  },
  {
    id: 6,
    title: "Support & Care",
    description: "Patient-focused service",
    icon: Zap,
    specs: [
      { label: "Staff", value: "Experienced Medical Team" },
      { label: "Assistance", value: "Patient Guidance & Support" },
      { label: "Booking", value: "Easy Appointment System" },
      { label: "Service", value: "Friendly & Professional Environment" },
    ],
  },
]

  const stats = [
    { label: 'Data Center Capacity', value: '500 PB', subtext: 'Distributed storage' },
    { label: 'Equipment Assets', value: '12,000+', subtext: 'Actively managed' },
    { label: 'Uptime SLA', value: '99.999%', subtext: 'Five nines guaranteed' },
    { label: 'Support Coverage', value: '24/7/365', subtext: 'Global operations' },
  ]

  const features = [
    {
      icon: Gauge,
      title: 'Real-time Monitoring',
      description: 'AI-powered analytics and predictive maintenance with millisecond-level metrics',
    },
    {
      icon: Cog,
      title: 'Auto-scaling',
      description: 'Dynamic resource allocation based on demand patterns and usage forecasting',
    },
    {
      icon: Lock,
      title: 'Security-First',
      description: 'Multi-layered defense with zero-trust architecture and threat intelligence',
    },
    {
      icon: Cloud,
      title: 'Hybrid Cloud',
      description: 'Seamless integration between on-premises and cloud infrastructure',
    },
  ]

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      {/* Header Navigation */}
      <nav style={{ 
        borderBottom: '1px solid rgba(232, 229, 223, 0.2)',
        backgroundColor: 'rgba(249, 248, 245, 0.5)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 40
      }}>
        <div style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: '1rem 1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ fontWeight: 'bold', fontSize: '1.125rem', color: '#1a2517' }}>
            
          </div>
          <div style={{
            display: 'none',
            gap: '1.5rem',
            fontSize: '0.875rem'
          }} className="sm:flex">
            <a href="#infrastructure" style={{ color: '#696360', cursor: 'pointer', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#acc8a2'} onMouseLeave={(e) => e.target.style.color = '#696360'}>Infrastructure</a>
            <a href="#facilities" style={{ color: '#696360', cursor: 'pointer', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#acc8a2'} onMouseLeave={(e) => e.target.style.color = '#696360'}>Facilities</a>
            <a href="#standards" style={{ color: '#696360', cursor: 'pointer', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = '#acc8a2'} onMouseLeave={(e) => e.target.style.color = '#696360'}>Standards</a>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      {/* <section style={{
        borderBottom: '1px solid rgba(232, 229, 223, 0.2)',
        backgroundColor: '#f9f8f5'
      }}>
        <div style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: '1.5rem',
          paddingTop: '5rem',
          paddingBottom: '7rem'
        }}>
          <div style={{ maxWidth: '56rem' }}>
            <div style={{
              marginBottom: '1.5rem',
              display: 'inline-block',
              backgroundColor: 'rgba(172, 200, 162, 0.15)',
              color: '#acc8a2',
              border: '1px solid rgba(172, 200, 162, 0.3)',
              padding: '0.5rem 1rem',
              borderRadius: '0.5rem',
              fontSize: '0.875rem'
            }}>
              ✓ Certified Infrastructure Standards
            </div>
            <h1 style={{
              marginBottom: '1.5rem',
              fontSize: 'clamp(2rem, 8vw, 3.75rem)',
              fontWeight: 'bold',
              color: '#1a2517',
              lineHeight: '1.2'
            }}>
              Advanced Technology & Equipment Infrastructure
            </h1>
            <p style={{
              fontSize: '1.125rem',
              color: '#696360',
              lineHeight: '1.625',
              marginBottom: '1.5rem',
              maxWidth: '42rem'
            }}>
              Comprehensive institutional infrastructure engineered to support academic excellence, research innovation, and operational resilience. Our technology ecosystem combines enterprise-grade systems with specialized academic equipment.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: 'fit-content' }}>
                </div>
            
              <Link href="/brochure.pdf" target="_blank" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '0.75rem 1.5rem',
                border: '1px solid rgba(172, 200, 162, 0.3)',
                color: '#acc8a2',
                borderRadius: '0.5rem',
                fontWeight: '500',
                backgroundColor: '#1a2517',
                cursor: 'pointer',
                transition: 'background-color 0.3s'
              }} onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(172, 200, 162, 0.05)'} onMouseLeave={(e) => e.target.style.backgroundColor = '#1a2517'}>
                Download Brochure
              </button>
              </Link>
            </div>
          </div>
        
      </section> */}



      <section
  style={{
    borderBottom: "1px solid rgba(232,229,223,0.2)",
    backgroundColor: "#f9f8f5",
  }}
>
  <div
    style={{
      maxWidth: "80rem",
      margin: "0 auto",
      padding: "5rem 1.5rem 7rem",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))",
      alignItems: "center",
      gap: "3rem",
    }}
  >
    {/* LEFT SIDE */}
    <div style={{ maxWidth: "56rem" }}>
      <div
        style={{
          marginBottom: "1.5rem",
          display: "inline-block",
          backgroundColor: "rgba(172,200,162,0.15)",
          color: "#acc8a2",
          border: "1px solid rgba(172,200,162,0.3)",
          padding: "0.5rem 1rem",
          borderRadius: "0.5rem",
          fontSize: "0.875rem",
        }}
      >
        ✓ Certified Infrastructure Standards
      </div>

      <h1
        style={{
          fontSize: "clamp(2rem,8vw,3.5rem)",
          fontWeight: "bold",
          color: "#1a2517",
          lineHeight: "1.2",
          marginBottom: "1.5rem",
        }}
      >
        Advanced Technology & Equipment Infrastructure
      </h1>

      <p
        style={{
          fontSize: "1.1rem",
          color: "#696360",
          lineHeight: "1.6",
          marginBottom: "2rem",
          maxWidth: "42rem",
        }}
      >
        Comprehensive institutional infrastructure engineered to support
        excellence, research innovation, and operational resilience.
        Our technology ecosystem combines enterprise-grade systems with
        professional medical equipment.
      </p>

      <Link href="/brochure.pdf" target="_blank" style={{ textDecoration: "none" }}>
        <button
          style={{
            padding: "0.85rem 1.8rem",
            borderRadius: "2rem",
            border: "none",
            backgroundColor: "#1a2517",
            color: "white",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#acc8a2";
            e.currentTarget.style.color = "#1a2517";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#1a2517";
            e.currentTarget.style.color = "white";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          Download Brochure
        </button>
      </Link>
    </div>
    <div
      style={{
        display: "flex",
        justifyContent: "center",
      }}
    >
      <img
        src="/Assets/lab-equipment.png" 
        alt="Medical Equipment"
        style={{
          width: "100%",
          maxWidth: "450px",
          borderRadius: "1.5rem",
          boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
          transition: "transform 0.3s ease",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.transform = "scale(1.05)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.transform = "scale(1)")
        }
      />
    </div>
  </div>
</section>
   <section
  style={{
    borderBottom: "1px solid rgba(232,229,223,0.2)",
    backgroundColor: "#ffffff",
  }}
>
  <div
    style={{
      maxWidth: "80rem",
      margin: "0 auto",
      padding: "5rem 1.5rem",
    }}
  >
    {/* Heading */}
    <div style={{ textAlign: "center", marginBottom: "3rem" }}>
      <h2
        style={{
          fontSize: "1.8rem",
          fontWeight: "bold",
          color: "#1a2517",
        }}
      >
        Quick Infrastructure Stats
      </h2>
      <p style={{ color: "#696360", marginTop: "0.5rem" }}>
        Performance & capacity overview at a glance
      </p>
    </div>

    {/* Cards */}
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
        gap: "1.5rem",
      }}
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          style={{
            borderRadius: "1rem",
            padding: "1.5rem",
            background:
              "linear-gradient(135deg,#f9f8f5 0%,#ffffff 100%)",
            border: "1px solid rgba(232,229,223,0.4)",
            transition: "all 0.4s ease",
            position: "relative",
            overflow: "hidden",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-8px) scale(1.03)";
            e.currentTarget.style.background =
              "linear-gradient(135deg,#1a2517 0%,#2a3a25 100%)";
            e.currentTarget.style.color = "white";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0) scale(1)";
            e.currentTarget.style.background =
              "linear-gradient(135deg,#f9f8f5 0%,#ffffff 100%)";
            e.currentTarget.style.color = "initial";
          }}
        >
          <p
            style={{
              fontSize: "0.8rem",
              fontWeight: "600",
              color: "#acc8a2",
              letterSpacing: "1px",
              textTransform: "uppercase",
            }}
          >
            {stat.label}
          </p>

          <p
            style={{
              fontSize: "2.2rem",
              fontWeight: "bold",
              margin: "0.5rem 0",
            }}
          >
            {stat.value}
          </p>

          <p style={{ fontSize: "0.85rem", opacity: 0.8 }}>
            {stat.subtext}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Technology & Facilities Grid */}
      <section id="infrastructure" style={{ backgroundColor: '#ffffff' }}>
        <div style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: '1.5rem',
          paddingTop: '6rem',
          paddingBottom: '8rem'
        }}>
          <div style={{ marginBottom: '4rem' }}>
            <h2 style={{
              marginBottom: '1rem',
              fontSize: '2.25rem',
              fontWeight: 'bold',
              color: '#1a2517'
            }}>
              Technology Facilities & Infrastructure
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#696360',
              maxWidth: '48rem'
            }}>
              State-of-the-art infrastructure supporting research, education, and institutional operations. Each facility is equipped with latest technologies and maintains highest operational standards.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {technologies.map((tech) => {
              const Icon = tech.icon
              return (
                <div
                  key={tech.id}
                  style={{
                    borderRadius: '0.5rem',
                    border: '1px solid rgba(232, 229, 223, 0.3)',
                    backgroundColor: 'rgba(249, 248, 245, 0.4)',
                    transition: 'all 0.3s',
                    overflow: 'hidden',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(172, 200, 162, 0.4)'
                    e.currentTarget.style.backgroundColor = 'rgba(249, 248, 245, 0.7)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(232, 229, 223, 0.3)'
                    e.currentTarget.style.backgroundColor = 'rgba(249, 248, 245, 0.4)'
                  }}
                >
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{
                      marginBottom: '1rem',
                      display: 'inline-flex',
                      borderRadius: '0.5rem',
                      backgroundColor: 'rgba(172, 200, 162, 0.12)',
                      padding: '0.75rem'
                    }}>
                      <Icon style={{ height: '1.25rem', width: '1.25rem', color: '#acc8a2' }} />
                    </div>
                    <h3 style={{
                      marginBottom: '0.5rem',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      color: '#1a2517'
                    }}>{tech.title}</h3>
                    <p style={{
                      marginBottom: '1.25rem',
                      fontSize: '0.875rem',
                      color: '#696360'
                    }}>{tech.description}</p>
                    
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.625rem',
                      borderTop: '1px solid rgba(232, 229, 223, 0.2)',
                      paddingTop: '1.25rem'
                    }}>
                      {tech.specs.map((spec, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.75rem' }}>
                          <span style={{
                            fontWeight: '600',
                            color: 'rgba(172, 200, 162, 0.8)',
                            textTransform: 'uppercase',
                            minWidth: 'fit-content'
                          }}>
                            {spec.label}:
                          </span>
                          <span style={{ color: '#696360' }}>
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

    

      {/* Accreditation & Standards */}
      <section id="standards" style={{
        borderTop: '1px solid rgba(232, 229, 223, 0.2)',
        backgroundColor: '#ffffff'
      }}>
        <div style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: '1.5rem',
          paddingTop: '6rem',
          paddingBottom: '8rem'
        }}>
          <div style={{ marginBottom: '4rem' }}>
            <h2 style={{
              marginBottom: '1rem',
              fontSize: '2.25rem',
              fontWeight: 'bold',
              color: '#1a2517'
            }}>
              Certifications & Standards
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#696360',
              maxWidth: '48rem'
            }}>
              All infrastructure meets international standards and is subject to regular audits and compliance assessments
            </p>
          </div>

       <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "1rem",
  }}
>
  {[
    { icon: Award, title: "ISO 27001", desc: "Information Security Management" },
    { icon: Award, title: "ISO 9001", desc: "Quality Management Systems" },
    { icon: BookOpen, title: "HEC Accredited", desc: "Higher Education Commission" },
    { icon: Settings, title: "Certified Lab", desc: "Professional Medical Standards" },
  ].map((item, idx) => {
    const ItemIcon = item.icon;
    const isDark = idx % 2 === 1; 

    return (
      <div
        key={idx}
        style={{
          borderRadius: "0.75rem",
          padding: "1.2rem",
          textAlign: "center",
          transition: "all 0.3s ease",
          cursor: "pointer",
          border: isDark
            ? "1px solid rgba(255,255,255,0.08)"
            : "1px solid rgba(0,0,0,0.08)",
          background: isDark
            ? "linear-gradient(135deg,#1a2517,#0f1a0f)"
            : "#f9f8f5",
          color: isDark ? "white" : "#1a2517",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-6px)";
          e.currentTarget.style.boxShadow =
            "0 10px 25px rgba(0,0,0,0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        <div style={{ marginBottom: "0.6rem" }}>
          <ItemIcon
            style={{
              height: "1.2rem",
              width: "1.2rem",
              color: isDark ? "#acc8a2" : "#1a2517",
            }}
          />
        </div>

        <h3
          style={{
            fontSize: "0.85rem",
            fontWeight: "600",
            marginBottom: "0.3rem",
          }}
        >
          {item.title}
        </h3>

        <p
          style={{
            fontSize: "0.7rem",
            opacity: 0.8,
          }}
        >
          {item.desc}
        </p>
      </div>
    );
  })}
</div>
</div>
</section>
    <section
  style={{
    borderTop: "1px solid rgba(232,229,223,0.2)",
    background: "linear-gradient(135deg,#f9f8f5,#ffffff)",
  }}
>
  <div
    style={{
      maxWidth: "60rem",
      margin: "0 auto",
      padding: "6rem 1.5rem",
      textAlign: "center",
    }}
  >
    <h2
      style={{
        fontSize: "2.2rem",
        fontWeight: "bold",
        color: "#1a2517",
        marginBottom: "1rem",
      }}
    >
      More Information Required?
    </h2>

    <p
      style={{
        fontSize: "1.05rem",
        color: "#696360",
        maxWidth: "45rem",
        margin: "0 auto 3rem",
        lineHeight: "1.6",
      }}
    >
      For detailed specifications, technical documentation, or facility tours,
      feel free to contact our team anytime. We are here to assist you.
    </p>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
        gap: "1.5rem",
        marginBottom: "3rem",
      }}
    >
      {[
        { title: "Email Us", value: "citylab@gmail.com" },
        { title: "Call Us", value: "+92 3175585358" },
        { title: "Visit Us", value: "CityLab Diagnostic Center" },
      ].map((item, idx) => (
        <div
          key={idx}
          style={{
            borderRadius: "1rem",
            padding: "1.8rem",
            background: "rgba(255,255,255,0.6)",
            border: "1px solid rgba(172,200,162,0.3)",
            backdropFilter: "blur(10px)",
            transition: "all 0.3s ease",
            cursor: "pointer",
          }}
        //   onMouseEnter={(e) => {
        //     e.currentTarget.style.transform = "translateY(-8px)";
        //     e.currentTarget.style.background = "#1a2517";
        //     e.currentTarget.style.color = "white";
        //   }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.background = "rgba(255,255,255,0.6)";
            e.currentTarget.style.color = "initial";
          }}
        >
          <h3
            style={{
              fontWeight: "600",
              marginBottom: "0.5rem",
              fontSize: "0.9rem",
            }}
          >
            {item.title}
          </h3>

          <p
            style={{
              fontSize: "0.85rem",
              color: "#acc8a2",
              fontWeight: "500",
            }}
          >
            {item.value}
          </p>
        </div>
      ))}
    </div>

    {/* Button */}
    <Link href="/Appointment" style={{ textDecoration: "none" }}>
    <button
      style={{
        padding: "0.9rem 2.2rem",
        borderRadius: "2rem",
        border: "none",
        background: "#1a2517",
        color: "white",
        fontWeight: "600",
        cursor: "pointer",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "#acc8a2";
        e.currentTarget.style.color = "#1a2517";
        e.currentTarget.style.transform = "scale(1.05)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "#1a2517";
        e.currentTarget.style.color = "white";
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      Book Appointment
    </button>
    </Link>
  </div>
</section>
    </main>
  )
}

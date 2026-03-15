'use client';

export default function FullProfilePage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg,#acc8a2 0%,#f5f7f2 50%,#ffffff 100%)',
        padding: '5rem 1.5rem',
        color: '#1a2517',
      }}
    >
      {/* Global Reset */}
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
      `}</style>

      {/* ================= PROFILE CARD ================= */}
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          background: 'white',
          borderRadius: '30px',
          padding: '4rem',
          boxShadow: '0 25px 70px rgba(0,0,0,0.08)',
        }}
      >
        {/* ===== HEADER ===== */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1
            style={{
              fontSize: '3rem',
              fontWeight: '800',
              background: 'linear-gradient(90deg,#1a2517,#acc8a2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Dr. Ayaz Ahmed
          </h1>

          <p
            style={{
              marginTop: '1rem',
              fontSize: '1.2rem',
              fontWeight: '500',
              color: '#555',
            }}
          >
            Head of Laboratory Department
          </p>
        </div>

        {/* ================= SUMMARY ================= */}
        <div style={{ marginBottom: '3rem' }}>
          <h2
            style={{
              fontSize: '1.8rem',
              fontWeight: '700',
              marginBottom: '1rem',
              borderLeft: '6px solid #acc8a2',
              paddingLeft: '1rem',
            }}
          >
            Professional Summary
          </h2>

          <div
            style={{
              background: 'linear-gradient(135deg,#eef6ec,#ffffff)',
              padding: '1.8rem',
              borderRadius: '20px',
              border: '1px solid #e0dcd7',
              fontSize: '1.05rem',
              lineHeight: '1.9',
              color: '#444',
            }}
          >
            Dr. Ayaz Ahmed is a highly experienced laboratory specialist with
            15+ years of expertise in diagnostic medicine, quality assurance,
            automation systems, and clinical research. He has led modern
            laboratory transformation projects and implemented advanced testing
            technologies to improve accuracy, efficiency, and patient safety.
          </div>
        </div>

        {/* ================= EXPERTISE ================= */}
        <div>
          <h2
            style={{
              fontSize: '1.8rem',
              fontWeight: '700',
              marginBottom: '2rem',
              borderLeft: '6px solid #1a2517',
              paddingLeft: '1rem',
            }}
          >
            Core Expertise
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))',
              gap: '1.5rem',
            }}
          >
            {[
              'Advanced Diagnostic Laboratory Management',
              'Quality Control & Regulatory Compliance',
              'Automation & Digital Lab Systems',
              'Clinical Research Coordination',
              'Medical Training & Academic Supervision',
              'Precision Testing & Data Accuracy',
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  background:
                    index % 2 === 0
                      ? 'linear-gradient(135deg,#acc8a2,#dff0d6)'
                      : 'linear-gradient(135deg,#1a2517,#2c3a2c)',
                  color: index % 2 === 0 ? '#1a2517' : 'white',
                  padding: '1.5rem',
                  borderRadius: '18px',
                  fontWeight: '600',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
                  transition: '0.3s',
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
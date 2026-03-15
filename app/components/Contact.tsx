'use client';

import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';
import { FormEvent, useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: '',
        });

        setTimeout(() => setSubmitted(false), 3000);
      } else {
        alert(data.error || 'Something went wrong');
      }
    } catch (error) {
      alert('Server error');
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f4faf7',
        fontFamily: 'Poppins, sans-serif',
        color: '#1e2f28',
      }}
    >
      <div
        style={{
          padding: '120px 20px 80px',
          textAlign: 'center',
          background: 'linear-gradient(135deg,#e8f5f1,#f4faf7)',
        }}
      >
        <h1
          style={{
            fontSize: '42px',
            fontWeight: '700',
            marginBottom: '20px',
          }}
        >
          Contact City Clinics
        </h1>
        <p
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            fontSize: '17px',
            color: '#4b6358',
            lineHeight: '1.6',
          }}
        >
          We're here to assist you with appointments, lab inquiries,
          and medical support. Reach out to our team anytime.
        </p>
      </div>
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '60px 20px',
          display: 'grid',
          gridTemplateColumns: '1fr 1.3fr',
          gap: '60px',
        }}
      >
        {/* ===== LEFT: INFO CARDS ===== */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {[
            {
              icon: <Mail size={22} />,
              title: 'Email Us',
              text: (
                <a
                  href="mailto:citylab@gmail.com"
                  style={{
                    color: '#acc8a2',
                    fontSize: '14px',
                    textDecoration: 'none',
                  }}
                >
                  citylab@gmail.com
                </a>
              ),
            },
            {
              icon: <Phone size={22} />,
              title: 'Call Us',
              text: '+92 3175585358',
            },
            {
              icon: <MapPin size={22} />,
              title: 'Visit Us',
              text: 'Hazara Road near Yum Bakers, Hassan Abdal',
            },
            {
              icon: <Clock size={22} />,
              title: 'Working Hours',
              text: 'Mon – Sun : 8AM – 12AM',
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                background: 'white',
                padding: '25px',
                borderRadius: '18px',
                display: 'flex',
                gap: '20px',
                alignItems: 'center',
                boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                border: '1px solid #e0eee8',
              }}
            >
              <div
                style={{
                  background: '#1a2517',
                  color: '#acc8a2',
                  width: '50px',
                  height: '50px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {item.icon}
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '15px', fontWeight: '600' }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, color: '#acc8a2', fontSize: '14px' }}>
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ===== RIGHT: FORM ===== */}
        <div
          style={{
            background: 'white',
            padding: '40px',
            borderRadius: '25px',
            boxShadow: '0 15px 40px rgba(0,0,0,0.06)',
            border: '1px solid #e0eee8',
          }}
        >
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <h2 style={{ color: '#1a2517' }}>Message Sent Successfully</h2>
              <p style={{ color: '#4b6358' }}>
                Our team will contact you shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
            >
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                value={formData.name}
                onChange={handleChange}
                style={inputStyle}
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                value={formData.email}
                onChange={handleChange}
                style={inputStyle}
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                style={inputStyle}
              />
              <textarea
                rows={5}
                name="message"
                placeholder="Your Message"
                required
                value={formData.message}
                onChange={handleChange}
                style={{ ...inputStyle, resize: 'none' }}
              />
              <button
                type="submit"
                disabled={loading}
                style={{
                  background: '#1a2517',
                  color: '#acc8a2',
                  padding: '14px',
                  border: 'none',
                  borderRadius: '30px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '15px',
                }}
              >
                {loading ? 'Sending...' : 'Send Message'}
                <ArrowRight size={18} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '12px',
  border: '1px solid #acc8a2',
  fontSize: '14px',
  outline: 'none',
};
'use client';

import Link from 'next/link';
import { Home, Search } from 'lucide-react';
import { Stethoscope } from "lucide-react";

export default function NotFound() {
  return (
 <div
  style={{
    minHeight: "100vh",
    paddingTop: "100px",
    paddingLeft: "20px",
    paddingRight: "20px",
    paddingBottom: "10px", 
    background: "linear-gradient(135deg, #f5ede3 0%, #e8dfd7 100%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    zIndex: 10,
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  }}
>
 
 
      {/* Decorative circles - scattered around */}
      <div
        style={{
          position: 'absolute',
          top: '80px',
          left: '60px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          backgroundColor: '#acc8a2',
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '150px',
          right: '100px',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          backgroundColor: '#6a7d64',
          opacity: 0.6,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '200px',
          left: '50px',
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          backgroundColor: '#2d302c',
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '250px',
          right: '80px',
          width: '45px',
          height: '45px',
          borderRadius: '50%',
          backgroundColor: '#acc8a2',
          opacity: 0.5,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '300px',
          left: '10%',
          width: '65px',
          height: '65px',
          borderRadius: '50%',
          backgroundColor: '#e6d4c8',
          opacity: 0.6,
        }}
      />


      <div
        style={{
          position: 'absolute',
          top: '100px',
          right: '15%',
          fontSize: '120px',
          opacity: 0.05,
          color: '#333',
        }}
      >
        
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: '150px',
          left: '12%',
          fontSize: '100px',
          opacity: 0.06,
          color: '#333',
        }}
      >
        
      </div>
      <div
        style={{
          position: 'absolute',
          top: '50px',
          left: '5%',
          fontSize: '80px',
          opacity: 0.04,
          color: '#333',
        }}
      >
        
      </div>

    
      <div
        style={{
          textAlign: 'center',
          position: 'relative',
          zIndex: 10,
          maxWidth: '600px',
        }}
      >
        {/* 404 Text */}
        <div
          style={{
            fontSize: '140px',
            fontWeight: 'bold',
            letterSpacing: '10px',
            marginBottom: '20px',
            lineHeight: 1,
            display: 'flex',
            justifyContent: 'center',
            gap: '15px',
          }}
        >
          <span style={{ color: '#acc8a2' }}>4</span>
          <span style={{ color: '#1a2517' }}>0</span>
          <span style={{ color: '#acc8a2' }}>4</span>
        </div>

        {/* Building Icon */}
        <div
          style={{
            margin: '30px 0 40px 0',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: '100px',
              height: '100px',
              backgroundColor: 'rgba(91, 157, 181, 0.15)',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
           
            <Stethoscope size={60} color="#1a2517" strokeWidth={1.5} />
          </div>
        </div>

        
        <h1
          style={{
            fontSize: '42px',
            fontWeight: '700',
            color: '#1a2517',
            marginBottom: '20px',
            letterSpacing: '-0.5px',
          }}
        >
          Oops! Page Not Found
        </h1>

        
        <p
          style={{
            fontSize: '18px',
            color: '#555',
            marginBottom: '12px',
            lineHeight: '1.6',
            fontWeight: '500',
          }}
        >
          Looks like this page took a medical leave of absence
        </p>
        <p
          style={{
            fontSize: '18px',
            color: '#666',
            marginBottom: '50px',
            lineHeight: '1.6',
          }}
        >
          and wandered off campus! Don't worry, even our best doctors
          sometimes get lost in the hallways.
        </p>

        
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            alignItems: 'center',
          }}
        >
          {/* Primary Button - Return Home */}
          <Link href="/" style={{ textDecoration: 'none' }}>
            <button
              style={{
                width: '360px',
                padding: '16px 24px',
                fontSize: '18px',
                fontWeight: '600',
                color: 'white',
                backgroundColor: '#acc8a2',
                border: 'none',
                borderRadius: '50px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(0, 74, 122, 0.2)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#003050';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 74, 122, 0.35)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#004a7a';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 74, 122, 0.2)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <Home size={20} />
              Back to Home
            </button>
          </Link>

        
          <Link href="/Services" style={{ textDecoration: 'none' }}>
            <button
              style={{
                width: '360px',
                padding: '16px 24px',
                fontSize: '18px',
                fontWeight: '600',
                color: '#acc8a2',
                backgroundColor: '#acc8a2',
                border: '2.5px solid #1a2517',
                borderRadius: '50px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#8aa87c';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#acc8a2';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <Search size={20} />
              Search Services
            </button>
          </Link>
        </div>


      
      </div>
    </div>
  );
}






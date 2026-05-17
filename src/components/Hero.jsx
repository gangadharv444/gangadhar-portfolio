import React from 'react';
import { portfolioConfig } from '../config';

function Hero() {
  return (
    <div style={{
      textAlign: 'center',
      animation: 'tagline 1s ease-out both',
      width: '100%',
      maxWidth: '660px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '24px'
    }}>
      
      {/* Profile Image container with shimmering ring */}
      <div style={{ position: 'relative', width: 'clamp(120px, 15vw, 180px)', height: 'clamp(120px, 15vw, 180px)', marginBottom: '10px' }}>
        <div style={{
          position: 'absolute', inset: '-6px', borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(120,60,255,0.8), rgba(0,200,160,0.8))',
          animation: 'ringPulse 3s ease-in-out infinite',
          zIndex: 0
        }}></div>
        <img 
          src={portfolioConfig.profileImage} 
          alt={portfolioConfig.name}
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '50%',
            border: '4px solid rgba(255,255,255,0.1)',
            zIndex: 1,
            backgroundColor: '#1e1e2f',
            boxSizing: 'border-box',
            display: 'block'
          }}
        />
      </div>

      <div>

        <h1 style={{
          fontSize: 'clamp(36px, 6vw, 64px)',
          fontWeight: 600,
          background: 'linear-gradient(135deg, #fff 0%, rgba(180,160,255,0.9) 50%, rgba(120,220,180,0.9) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          margin: 0,
          lineHeight: 1.2,
          paddingBottom: '10px',
          letterSpacing: '-1px'
        }}>
          {portfolioConfig.name}
        </h1>
        
        <h2 style={{
          fontSize: 'clamp(18px, 3vw, 24px)',
          color: 'rgba(200,190,230,0.8)',
          marginTop: '8px',
          marginBottom: '28px',
          fontWeight: 400
        }}>
          {portfolioConfig.title}
        </h2>
        
        <a 
          href="/resume.pdf"
          download="Gangadhar_V_Resume.pdf"
          className="glass-card"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 24px',
            borderRadius: '12px',
            textDecoration: 'none',
            color: 'rgba(255,255,255,0.9)',
            fontWeight: 500,
            fontSize: '15px',
            background: 'rgba(120,60,255,0.15)',
            border: '1px solid rgba(160,100,255,0.4)',
            boxShadow: '0 4px 15px rgba(120,60,255,0.2)'
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 3v4a1 1 0 0 0 1 1h4"></path>
            <path d="M17 21H7a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"></path>
            <path d="M12 17v-6"></path>
            <path d="M9.5 14.5l2.5 2.5l2.5 -2.5"></path>
          </svg>
          Download Resume
        </a>

      </div>
      
    </div>
  );
}

export default Hero;

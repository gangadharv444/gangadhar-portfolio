import React from 'react';
import { portfolioConfig } from '../config';
import { IconBrandGithub, IconBrandLinkedin, IconMail, IconCode } from '@tabler/icons-react';

function Contact() {
  return (
    <div className="glass-panel" style={{
      position: 'relative',
      overflow: 'hidden',
      borderRadius: '20px',
      padding: '32px',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)' }}></div>
      <div style={{ position: 'absolute', top: 0, left: '-40%', width: '40%', height: '100%', background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent)', animation: 'shimmer 6s ease-in-out infinite', pointerEvents: 'none' }}></div>
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <div style={{ fontSize: '11px', letterSpacing: '3px', color: 'rgba(180,160,255,0.6)', textTransform: 'uppercase', marginBottom: '8px' }}>
            Let's connect
          </div>
          <div style={{ fontSize: '24px', fontWeight: 600, color: 'rgba(255,255,255,0.92)' }}>
            Open for opportunities
          </div>
          <div style={{ fontSize: '14px', color: 'rgba(200,190,230,0.6)', marginTop: '4px' }}>
            Data Science · AI/ML · Full Stack
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#3de89a', animation: 'pulse 2s ease-in-out infinite', boxShadow: '0 0 8px #3de89a88' }}></div>
            <span style={{ fontSize: '13px', color: 'rgba(180,240,210,0.8)', fontWeight: 500 }}>Active & Ready</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '8px' }}>
        <a 
          href={`mailto:${portfolioConfig.email}`}
          className="glass-card"
          style={{ padding: '12px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'rgba(255,255,255,0.9)' }}
        >
          <IconMail size={18} color="rgba(180,160,255,0.9)" />
          <span style={{ fontSize: '14px', fontWeight: 500 }}>Email Me</span>
        </a>
        <a 
          href={portfolioConfig.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card"
          style={{ padding: '12px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'rgba(255,255,255,0.9)' }}
        >
          <IconBrandLinkedin size={18} color="rgba(120,220,180,0.9)" />
          <span style={{ fontSize: '14px', fontWeight: 500 }}>LinkedIn</span>
        </a>
        <a 
          href={portfolioConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card"
          style={{ padding: '12px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'rgba(255,255,255,0.9)' }}
        >
          <IconBrandGithub size={18} color="rgba(200,190,230,0.9)" />
          <span style={{ fontSize: '14px', fontWeight: 500 }}>GitHub</span>
        </a>
        <a 
          href={portfolioConfig.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card"
          style={{ padding: '12px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'rgba(255,255,255,0.9)' }}
        >
          <IconCode size={18} color="rgba(255,160,80,0.9)" />
          <span style={{ fontSize: '14px', fontWeight: 500 }}>LeetCode</span>
        </a>
      </div>
    </div>
  );
}

export default Contact;

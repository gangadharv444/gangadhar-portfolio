import React from 'react';
import { portfolioConfig } from '../config';
import { IconSchool, IconBook2 } from '@tabler/icons-react';

function About() {
  return (
    <div className="glass-panel" style={{
      borderRadius: '24px',
      padding: '40px',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{ position: 'absolute', top: 0, left: '-40%', width: '40%', height: '100%', background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent)', animation: 'shimmer 6s ease-in-out infinite', pointerEvents: 'none' }}></div>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)' }}></div>

      <h3 style={{ fontSize: '24px', fontWeight: 600, color: 'rgba(255,255,255,0.95)' }}>About Me</h3>
      <p style={{ color: 'rgba(200,190,230,0.85)', fontSize: '16px', lineHeight: 1.6 }}>
        {portfolioConfig.about}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '20px', marginTop: '10px' }}>
        {portfolioConfig.education.map((edu, index) => (
          <div key={index} className="glass-card" style={{ padding: '20px', borderRadius: '16px', position: 'relative' }}>
             <div style={{
                position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(120,60,255,0.05) 0%, transparent 60%)', borderRadius: '16px', pointerEvents: 'none'
             }}></div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(120,60,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {index === 0 ? <IconSchool size={20} color="rgba(180,140,255,0.9)" /> : <IconBook2 size={20} color="rgba(180,140,255,0.9)" />}
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'rgba(255,255,255,0.95)' }}>{edu.degree}</div>
                  <div style={{ fontSize: '12px', color: 'rgba(200,190,230,0.6)' }}>{edu.duration}</div>
                </div>
             </div>
             <div style={{ fontSize: '13px', color: 'rgba(200,190,230,0.8)' }}>
               {edu.institution}
             </div>
             <div style={{ fontSize: '13px', color: 'rgba(180,240,210,0.9)', marginTop: '8px', fontWeight: 500 }}>
               {edu.score}
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;

import React from 'react';
import { portfolioConfig } from '../config';

function Skills() {
  return (
    <div style={{ width: '100%' }}>
      <h3 style={{ fontSize: '24px', fontWeight: 600, color: 'rgba(255,255,255,0.95)', marginBottom: '24px' }}>Skills & Technologies</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '20px' }}>
        {portfolioConfig.skills.map((skillGroup, index) => (
          <div key={index} className="glass-card" style={{ padding: '24px 20px', borderRadius: '20px', position: 'relative' }}>
             <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)', borderRadius: '20px 20px 0 0' }}></div>
             <div style={{
                position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,200,160,0.05) 0%, transparent 60%)', borderRadius: '20px', pointerEvents: 'none'
             }}></div>
             
             <div style={{ fontSize: '15px', fontWeight: 500, color: 'rgba(255,255,255,0.95)', marginBottom: '16px' }}>{skillGroup.category}</div>
             
             <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
               {skillGroup.items.map((item, i) => (
                 <span key={i} style={{
                   background: 'rgba(255,255,255,0.08)',
                   border: '1px solid rgba(255,255,255,0.1)',
                   padding: '6px 12px',
                   borderRadius: '8px',
                   fontSize: '13px',
                   color: 'rgba(200,190,230,0.9)'
                 }}>
                   {item}
                 </span>
               ))}
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;

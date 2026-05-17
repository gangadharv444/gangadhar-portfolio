import React, { useState } from 'react';
import { portfolioConfig } from '../config';
import { IconGavel, IconBolt, IconSalad, IconExternalLink, IconPlayerPlay } from '@tabler/icons-react';

const iconMap = {
  IconGavel: IconGavel,
  IconBolt: IconBolt,
  IconSalad: IconSalad,
};

function ProjectCard({ project, index }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const IconComponent = iconMap[project.icon] || IconExternalLink;
  const delay = index * 1.3;

  return (
    <div
      className="glass-card" 
      style={{
        display: 'flex',
        flexDirection: 'column',
        position: 'relative', 
        overflow: 'hidden', 
        borderRadius: '20px', 
        padding: '28px 20px 24px', 
        animation: `cardFloat${(index % 3) + 1 || ''} ${7 + index}s ease-in-out infinite`
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px) scale(1.03)';
        e.currentTarget.style.borderColor = project.color;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)';
      }}
    >
      {/* Shimmer Effect */}
      <div style={{
        position: 'absolute', top: 0, left: '-40%', width: '60%', height: '100%', 
        background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.12),transparent)', 
        animation: 'shimmer 4s ease-in-out infinite', 
        animationDelay: `${delay}s`, 
        pointerEvents: 'none'
      }}></div>
      
      {/* Background Gradient Layer */}
      <div style={{
        position: 'absolute', inset: 0, 
        background: `linear-gradient(135deg, ${project.bgGradient} 0%, transparent 60%)`, 
        borderRadius: '20px', 
        pointerEvents: 'none'
      }}></div>
      
      {/* Top border line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px', 
        background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.5),transparent)', 
        borderRadius: '20px 20px 0 0'
      }}></div>
      
      {/* Video / Thumbnail Container */}
      {project.videoUrl && (
        <div style={{ 
          position: 'relative', width: '100%', height: '160px', 
          marginBottom: '20px', borderRadius: '12px', overflow: 'hidden', 
          background: '#000', border: '1px solid rgba(255,255,255,0.1)' 
        }}>
          <video 
            src={project.videoUrl + "#t=0.001"} 
            preload="metadata"
            autoPlay={isPlaying}
            controls={isPlaying}
            playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onEnded={() => setIsPlaying(false)}
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
          />
          {!isPlaying && (
            <div 
              style={{
                position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(0,0,0,0.3)', cursor: 'pointer', transition: 'background 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.1)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.3)'}
              onClick={() => setIsPlaying(true)}
            >
              <div style={{ 
                width: '48px', height: '48px', borderRadius: '50%', 
                background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', 
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid rgba(255,255,255,0.3)'
              }}>
                <IconPlayerPlay size={24} color="#fff" style={{ marginLeft: '4px' }} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Fallback Icon if no video */}
      {!project.videoUrl && (
        <div style={{
          width: '42px', height: '42px', borderRadius: '14px', 
          background: project.bgGradient, border: `1px solid ${project.borderColor}`, 
          display: 'flex', alignItems: 'center', justifyContent: 'center', 
          marginBottom: '16px', 
          animation: 'ringPulse 3s ease-in-out infinite', 
          animationDelay: `${index}s`
        }}>
          <IconComponent size={20} color={project.color} />
        </div>
      )}
      
      <div style={{ fontSize: '18px', fontWeight: 600, color: 'rgba(255,255,255,0.95)', marginBottom: '8px' }}>
        {project.title}
      </div>
      <div style={{ fontSize: '13px', color: 'rgba(200,190,230,0.8)', lineHeight: 1.5, flexGrow: 1 }}>
        {project.fullDescription}
      </div>
      <a 
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          marginTop: '20px', fontSize: '11px', color: project.color, 
          letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 500,
          display: 'inline-flex', alignItems: 'center', gap: '4px', textDecoration: 'none',
          alignSelf: 'flex-start'
        }}
      >
        View Project <IconExternalLink size={12} />
      </a>
    </div>
  );
}

function Projects() {
  return (
    <div style={{ width: '100%' }}>
      <h3 style={{ fontSize: '24px', fontWeight: 600, color: 'rgba(255,255,255,0.95)', marginBottom: '24px' }}>Featured Projects</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '20px' }}>
        
        {portfolioConfig.projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}

      </div>
    </div>
  );
}

export default Projects;

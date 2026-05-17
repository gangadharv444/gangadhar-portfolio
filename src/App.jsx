import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      minHeight: '100vh',
      overflow: 'hidden',
      color: '#fff',
    }}>
      
      {/* Background Blobs Layer */}
      <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        <div style={{
          position: 'absolute', width: '380px', height: '380px', top: '-60px', left: '-80px',
          background: 'radial-gradient(circle, rgba(120,60,255,0.55) 0%, transparent 70%)',
          filter: 'blur(2px)',
          animation: 'drift1 18s ease-in-out infinite, morph1 18s ease-in-out infinite',
          borderRadius: '60% 40% 55% 45%/50% 60% 40% 50%'
        }}></div>
        <div style={{
          position: 'absolute', width: '340px', height: '340px', top: '60px', right: '-60px',
          background: 'radial-gradient(circle, rgba(0,200,160,0.45) 0%, transparent 70%)',
          filter: 'blur(2px)',
          animation: 'drift2 22s ease-in-out infinite, morph2 22s ease-in-out infinite',
          borderRadius: '50% 50% 60% 40%/40% 60% 50% 50%'
        }}></div>
        <div style={{
          position: 'absolute', width: '300px', height: '300px', bottom: '-40px', left: '30%',
          background: 'radial-gradient(circle, rgba(60,120,255,0.4) 0%, transparent 70%)',
          filter: 'blur(2px)',
          animation: 'drift3 16s ease-in-out infinite, morph3 16s ease-in-out infinite',
          borderRadius: '45% 55% 50% 50%/60% 40% 60% 40%'
        }}></div>
        <div style={{
          position: 'absolute', width: '260px', height: '260px', bottom: '20px', right: '10%',
          background: 'radial-gradient(circle, rgba(255,60,160,0.35) 0%, transparent 70%)',
          filter: 'blur(2px)',
          animation: 'drift4 20s ease-in-out infinite, morph1 20s ease-in-out infinite',
          borderRadius: '60% 40% 55% 45%/50% 60% 40% 50%'
        }}></div>
      </div>

      {/* SVG Noise Texture Overlay */}
      <div style={{
        position: 'fixed',
        inset: 0,
        background: 'url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'400\'><filter id=\'n\'><feTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/><feColorMatrix type=\'saturate\' values=\'0\'/></filter><rect width=\'400\' height=\'400\' filter=\'url(%23n)\' opacity=\'0.04\'/></svg>")',
        pointerEvents: 'none',
        opacity: 0.6,
        zIndex: 1
      }}></div>

      {/* Main Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        padding: 'clamp(40px, 5vw, 80px) clamp(20px, 5vw, 40px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'clamp(60px, 8vw, 100px)',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>

    </div>
  );
}

export default App;

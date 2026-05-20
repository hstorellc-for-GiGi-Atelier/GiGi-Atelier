import { useRef, useEffect, useState } from 'react';
import GiltchTypeCascade from '../components/GiltchTypeCascade';

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center"
      style={{ zIndex: 1 }}
    >
      {/* Radial overlay for text legibility */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0) 70%)',
          zIndex: 1,
        }}
      />

      <div className="relative text-center px-6" style={{ zIndex: 2 }}>
        <h1
          className="font-display uppercase text-white"
          style={{
            fontSize: 'clamp(40px, 10vw, 100px)',
            fontWeight: 700,
            letterSpacing: '0.02em',
            lineHeight: 1.05,
            mixBlendMode: 'difference',
          }}
        >
          {visible ? (
            <GiltchTypeCascade text="TAILORING FOR THE" speed={25} />
          ) : (
            <span>&nbsp;</span>
          )}
          <br />
          {visible ? (
            <GiltchTypeCascade text="NEW YORK ELITE" speed={25} />
          ) : (
            <span>&nbsp;</span>
          )}
        </h1>

        <p
          className="font-body text-white mt-6"
          style={{
            fontSize: 'clamp(14px, 1.5vw, 18px)',
            fontWeight: 400,
            letterSpacing: '0.05em',
            lineHeight: 1.6,
            mixBlendMode: 'difference',
            opacity: visible ? 1 : 0,
            transition: 'opacity 1.5s ease 1.5s',
          }}
        >
          Expert alterations, repairs, and customization
        </p>

        <div
          className="mt-10 flex justify-center"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 1.5s ease 2s',
          }}
        >
          <button
            onClick={() => {
              const el = document.getElementById('services');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="font-display uppercase bg-white text-black hover:bg-opacity-90 transition-all"
            style={{
              padding: '14px 36px',
              borderRadius: '100px',
              fontSize: '13px',
              fontWeight: 500,
              letterSpacing: '0.1em',
            }}
          >
            explore services
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2"
        style={{
          transform: 'translateX(-50%)',
          zIndex: 2,
          opacity: visible ? 0.5 : 0,
          transition: 'opacity 2s ease 2.5s',
        }}
      >
        <div
          className="w-px bg-white"
          style={{
            height: '48px',
            animation: 'scrollPulse 2s ease-in-out infinite',
          }}
        />
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.3); }
        }
      `}</style>
    </section>
  );
}

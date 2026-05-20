import { useRef, useEffect, useState } from 'react';
import GiltchTypeCascade from '../components/GiltchTypeCascade';

export default function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer
      id="footer"
      ref={sectionRef}
      className="relative bg-black"
      style={{
        zIndex: 2,
        padding: 'clamp(80px, 15vh, 200px) clamp(24px, 5vw, 80px) clamp(40px, 5vh, 80px)',
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* CTA Area */}
      <div className="text-center" style={{ marginBottom: 'clamp(60px, 10vh, 120px)' }}>
        <p
          className="font-body uppercase text-white"
          style={{
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.15em',
            marginBottom: '32px',
            opacity: visible ? 1 : 0,
            transition: 'opacity 1s ease',
          }}
        >
          By Appointment Only
        </p>

        <h2
          className="font-display uppercase text-white"
          style={{
            fontSize: 'clamp(32px, 6vw, 72px)',
            fontWeight: 700,
            letterSpacing: '0.01em',
            lineHeight: 1.1,
            marginBottom: '40px',
          }}
        >
          {visible ? (
            <GiltchTypeCascade text="BOOK YOUR CONSULTATION" speed={25} />
          ) : (
            <span style={{ opacity: 0 }}>&nbsp;</span>
          )}
        </h2>

        <div
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 1s ease 1s',
          }}
        >
          <a
            href="mailto:appointments@gigiatelier.nyc"
            className="inline-block font-display uppercase bg-white text-black hover:bg-opacity-90 transition-all"
            style={{
              padding: '16px 48px',
              borderRadius: '100px',
              fontSize: '14px',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textDecoration: 'none',
            }}
          >
            request appointment
          </a>
        </div>

        <div
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 1s ease 1.5s',
          }}
        >
          <span
            className="font-body text-white"
            style={{ fontSize: '13px', opacity: 0.5 }}
          >
            New York City
          </span>
          <span
            className="hidden sm:block w-1 h-1 rounded-full bg-white"
            style={{ opacity: 0.3 }}
          />
          <span
            className="font-body text-white"
            style={{ fontSize: '13px', opacity: 0.5 }}
          >
            Premium Clients Only
          </span>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-white hover:opacity-60 transition-opacity"
            style={{ fontSize: '12px', letterSpacing: '0.05em' }}
          >
            Instagram
          </a>
          <a
            href="mailto:hello@gigiatelier.nyc"
            className="font-body text-white hover:opacity-60 transition-opacity"
            style={{ fontSize: '12px', letterSpacing: '0.05em' }}
          >
            Contact
          </a>
          <a
            href="#"
            className="font-body text-white hover:opacity-60 transition-opacity"
            style={{ fontSize: '12px', letterSpacing: '0.05em' }}
          >
            Privacy
          </a>
        </div>

        <p
          className="font-body text-white"
          style={{ fontSize: '11px', opacity: 0.3, letterSpacing: '0.03em' }}
        >
          &copy; {new Date().getFullYear()} GIGi Atelier New York. All rights reserved.
        </p>
      </div>

      {/* Giant GIGI Watermark */}
      <div
        className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none"
        style={{
          zIndex: 0,
          opacity: 0.03,
        }}
      >
        <span
          className="font-display text-white block text-center uppercase"
          style={{
            fontSize: 'clamp(200px, 35vw, 500px)',
            fontWeight: 700,
            lineHeight: 0.8,
            letterSpacing: '-0.02em',
            transform: 'translateY(20%)',
          }}
        >
          GIGI
        </span>
      </div>
    </footer>
  );
}

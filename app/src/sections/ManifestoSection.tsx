import { useRef, useEffect, useState } from 'react';
import GiltchTypeCascade from '../components/GiltchTypeCascade';

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center justify-center"
      style={{
        backgroundColor: '#f5f5f5',
        zIndex: 2,
        minHeight: '100vh',
        padding: 'clamp(80px, 15vh, 200px) clamp(24px, 5vw, 80px)',
      }}
    >
      <div className="max-w-6xl mx-auto">
        <p
          className="font-body uppercase text-black"
          style={{
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.15em',
            marginBottom: '32px',
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 1s ease',
          }}
        >
          Our Manifesto
        </p>

        <h2
          className="font-display uppercase text-black"
          style={{
            fontSize: 'clamp(28px, 6vw, 72px)',
            fontWeight: 700,
            letterSpacing: '0.01em',
            lineHeight: 1.1,
            textWrap: 'balance',
          }}
        >
          {isVisible ? (
            <GiltchTypeCascade
              text="YOUR WARDROBE DESERVES MORE THAN A BASIC FIX. YOU DESERVE A TRANSFORMATION."
              speed={20}
            />
          ) : (
            <span style={{ opacity: 0 }}>&nbsp;</span>
          )}
        </h2>

        <div
          className="mt-12 flex flex-col sm:flex-row gap-8"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 1s ease 1.5s',
          }}
        >
          <div className="flex-1">
            <p
              className="font-body text-black"
              style={{
                fontSize: '15px',
                lineHeight: 1.6,
                fontWeight: 400,
                maxWidth: '480px',
              }}
            >
              At GIGi Atelier, we believe every garment tells a story. Our master
              craftspeople don't just alter clothing — they elevate it. With decades
              of combined experience in haute couture techniques, we transform the
              ordinary into the extraordinary.
            </p>
          </div>
          <div className="flex-1">
            <p
              className="font-body text-black"
              style={{
                fontSize: '15px',
                lineHeight: 1.6,
                fontWeight: 400,
                maxWidth: '480px',
              }}
            >
              From bespoke suit reconstructions to delicate bridal gown alterations,
              from denim hemming to intricate embroidery and patchwork — every stitch
              is placed with precision, every detail considered with care. This is
              tailoring for those who refuse to settle.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

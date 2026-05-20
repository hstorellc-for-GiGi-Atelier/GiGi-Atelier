import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GiltchTypeCascade from '../components/GiltchTypeCascade';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'SUIT RECONSTRUCTION',
    subtitle: 'Precision Tailoring',
    description:
      'Complete restructuring of suits for the perfect fit. Canvas work, lapel reshaping, shoulder adjustments, and silhouette refinement for boardroom-ready elegance.',
    image: '/images/suit-buttonhole.jpg',
  },
  {
    title: 'BRIDAL & COUTURE',
    subtitle: 'Haute Couture Alterations',
    description:
      'Wedding gown fittings, corset adjustments, hemline modifications, bustle creation, and delicate lace restoration. Your dream dress, perfected to your form.',
    image: '/images/embroidery-silk.jpg',
  },
  {
    title: 'DENIM & LEATHER',
    subtitle: 'Expert Craftsmanship',
    description:
      'Precision jeans hemming with original hem preservation, leather jacket alterations, waistband adjustments, and patchwork that looks intentional, not improvised.',
    image: '/images/denim-seam.jpg',
  },
  {
    title: 'EMBROIDERY & PATCHES',
    subtitle: 'Artistic Details',
    description:
      'Custom embroidery, decorative and functional patch attachment, monogramming, button and rivet replacement with matched hardware. Details that distinguish.',
    image: '/images/embroidery-silk.jpg',
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const cards = track.querySelectorAll('.service-card');
    const totalWidth = track.scrollWidth - window.innerWidth;

    const scrollTween = gsap.to(track, {
      x: -totalWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${totalWidth}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    // Animate each card as it enters
    cards.forEach((card, i) => {
      gsap.from(card, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          containerAnimation: scrollTween,
          start: 'left 80%',
          toggleActions: 'play none none reverse',
        },
        delay: i * 0.1,
      });
    });

    return () => {
      scrollTween.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-black"
      style={{ zIndex: 2 }}
    >
      {/* Section Header */}
      <div
        ref={headerRef}
        className="text-center"
        style={{ padding: 'clamp(80px, 15vh, 160px) clamp(24px, 5vw, 80px) 0' }}
      >
        <p
          className="font-body uppercase text-white"
          style={{
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.15em',
            marginBottom: '24px',
            opacity: headerVisible ? 1 : 0,
            transition: 'opacity 1s ease',
          }}
        >
          What We Do
        </p>
        <h2
          className="font-display uppercase text-white"
          style={{
            fontSize: 'clamp(36px, 7vw, 80px)',
            fontWeight: 700,
            letterSpacing: '0.01em',
            lineHeight: 1.05,
          }}
        >
          {headerVisible ? (
            <GiltchTypeCascade text="CORE SERVICES" speed={30} />
          ) : (
            <span style={{ opacity: 0 }}>&nbsp;</span>
          )}
        </h2>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={trackRef}
        className="flex items-center"
        style={{
          height: '100vh',
          paddingLeft: 'clamp(24px, 5vw, 80px)',
          gap: 'clamp(24px, 3vw, 48px)',
        }}
      >
        {services.map((service, index) => (
          <div
            key={index}
            className="service-card flex-shrink-0 relative overflow-hidden"
            data-cursor-expand
            style={{
              width: 'clamp(300px, 70vw, 700px)',
              height: 'clamp(400px, 70vh, 600px)',
              borderRadius: '4px',
            }}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url(${service.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'grayscale(100%) brightness(0.4)',
              }}
            />

            {/* Content */}
            <div
              className="relative h-full flex flex-col justify-end p-8"
              style={{ zIndex: 2 }}
            >
              <p
                className="font-body uppercase text-white"
                style={{
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.12em',
                  marginBottom: '12px',
                  opacity: 0.7,
                }}
              >
                {service.subtitle}
              </p>
              <h3
                className="font-display uppercase text-white"
                style={{
                  fontSize: 'clamp(24px, 4vw, 48px)',
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  lineHeight: 1.1,
                  marginBottom: '16px',
                }}
              >
                {service.title}
              </h3>
              <p
                className="font-body text-white"
                style={{
                  fontSize: '14px',
                  lineHeight: 1.5,
                  fontWeight: 400,
                  maxWidth: '400px',
                  opacity: 0.8,
                }}
              >
                {service.description}
              </p>
            </div>

            {/* Hover overlay */}
            <div
              className="absolute inset-0 bg-white pointer-events-none"
              style={{
                opacity: 0,
                transition: 'opacity 0.4s ease',
                mixBlendMode: 'overlay',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.opacity = '0.08';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.opacity = '0';
              }}
            />
          </div>
        ))}

        {/* End spacer */}
        <div style={{ width: 'clamp(24px, 5vw, 80px)', flexShrink: 0 }} />
      </div>
    </section>
  );
}

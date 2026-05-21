import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GiltchTypeCascade from '../components/GiltchTypeCascade';

gsap.registerPlugin(ScrollTrigger);

export default function ArchiveSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const video1Ref = useRef<HTMLDivElement>(null);
  const video2Ref = useRef<HTMLDivElement>(null);
  const img1Ref = useRef<HTMLDivElement>(null);
  const img2Ref = useRef<HTMLDivElement>(null);
  const img3Ref = useRef<HTMLDivElement>(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Video 1 stretch effect on scroll velocity
      if (video1Ref.current) {
        gsap.from(video1Ref.current, {
          scaleY: 0.8,
          opacity: 0,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: video1Ref.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });
      }

      // Video 2 entrance
      if (video2Ref.current) {
        gsap.from(video2Ref.current, {
          scale: 0.9,
          opacity: 0,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: video2Ref.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });
      }

      // Parallax images
      const parallaxItems = [
        { ref: img1Ref, speed: -80 },
        { ref: img2Ref, speed: -120 },
        { ref: img3Ref, speed: -60 },
      ];

      parallaxItems.forEach(({ ref, speed }) => {
        if (ref.current) {
          gsap.to(ref.current, {
            y: speed,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="archive"
      ref={sectionRef}
      className="relative bg-black"
      style={{
        zIndex: 2,
        padding: 'clamp(80px, 15vh, 200px) 0',
        overflow: 'hidden',
      }}
    >
      {/* Section Header */}
      <div
        ref={headerRef}
        className="text-center"
        style={{ padding: '0 clamp(24px, 5vw, 80px) clamp(60px, 10vh, 120px)' }}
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
          The Process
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
            <GiltchTypeCascade text="THE ARCHIVE" speed={30} />
          ) : (
            <span style={{ opacity: 0 }}>&nbsp;</span>
          )}
        </h2>
      </div>

      {/* Content Grid */}
      <div
        className="relative mx-auto"
        style={{
          maxWidth: '1400px',
          padding: '0 clamp(24px, 5vw, 80px)',
        }}
      >
        {/* Video 1 - Large, full-width */}
        <div
          ref={video1Ref}
          className="relative w-full overflow-hidden"
          style={{
            aspectRatio: '16/9',
            borderRadius: '4px',
            marginBottom: 'clamp(48px, 8vh, 100px)',
          }}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            style={{ filter: 'grayscale(40%)' }}
          >
            <source src="/videos/hero-sewing.mp4" type="video/mp4" />
          </video>
          <div
            className="absolute bottom-6 left-6"
            style={{ zIndex: 2 }}
          >
            <p
              className="font-body uppercase text-white"
              style={{
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.12em',
                opacity: 0.8,
              }}
            >
              Golden Thread — Precision Stitching
            </p>
          </div>
        </div>

        {/* Asymmetric Layout: Video 2 + Floating Images */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Floating Image 1 - top left */}
          <div
            ref={img1Ref}
            className="hidden lg:block lg:col-span-3"
            style={{ marginTop: '-60px' }}
          >
            <div
              className="overflow-hidden"
              style={{ borderRadius: '4px' }}
            >
              <img
                src="/images/denim-seam.jpg"
                alt="Denim seam detail"
                className="w-full object-cover"
                style={{
                  filter: 'grayscale(100%)',
                  aspectRatio: '3/4',
                }}
                loading="lazy"
              />
            </div>
          </div>

          {/* Video 2 - center */}
          <div className="lg:col-span-6">
            <div
              ref={video2Ref}
              className="relative w-full overflow-hidden"
              style={{
                aspectRatio: '16/9',
                borderRadius: '100px',
              }}
            >
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
                style={{ filter: 'grayscale(40%)' }}
              >
                <source src="/videos/process-pins.mp4" type="video/mp4" />
              </video>
              <div
                className="absolute bottom-6 left-8"
                style={{ zIndex: 2 }}
              >
                <p
                  className="font-body uppercase text-white"
                  style={{
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    opacity: 0.8,
                  }}
                >
                  The Fitting — Hand-Pinned Perfection
                </p>
              </div>
            </div>
          </div>

          {/* Floating Image 2 - right side */}
          <div
            ref={img2Ref}
            className="hidden lg:block lg:col-span-3"
            style={{ marginTop: '40px' }}
          >
            <div
              className="overflow-hidden"
              style={{ borderRadius: '4px' }}
            >
              <img
                src="/images/suit-buttonhole.jpg"
                alt="Suit buttonhole detail"
                className="w-full object-cover"
                style={{
                  filter: 'grayscale(100%)',
                  aspectRatio: '4/3',
                }}
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Floating Image 3 - bottom */}
        <div
          ref={img3Ref}
          className="hidden lg:block absolute"
          style={{
            right: '5%',
            bottom: '-5%',
            width: '220px',
          }}
        >
          <div
            className="overflow-hidden"
            style={{ borderRadius: '4px' }}
          >
            <img
              src="/images/embroidery-silk.jpg"
              alt="Embroidery detail"
              className="w-full object-cover"
              style={{
                filter: 'grayscale(100%)',
                aspectRatio: '3/4',
              }}
              loading="lazy"
            />
          </div>
        </div>

        {/* Service List */}
        <div
          className="mt-24 lg:mt-32 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8"
        >
          {[
            { name: 'Suit Alterations', detail: 'Jackets, trousers, vests' },
            { name: 'Wedding Dresses', detail: 'Fittings, hems, bustles' },
            { name: 'Jeans Hemming', detail: 'Original hem preservation' },
            { name: 'Patches Attached', detail: 'Decorative & functional' },
            { name: 'Buttons & Rivets', detail: 'Matching hardware' },
            { name: 'Design Improvements', detail: 'Reshape & restyle' },
            { name: 'Reshaping', detail: 'Silhouette refinement' },
            { name: 'Repairs', detail: 'Tears, seams, zippers' },
            { name: 'Dry Cleaning', detail: 'Premium garment care' },
          ].map((item, i) => (
            <div
              key={i}
              className="group border-t border-white border-opacity-20 pt-4"
            >
              <h4
                className="font-display uppercase text-white group-hover:translate-x-2 transition-transform"
                style={{
                  fontSize: '16px',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  marginBottom: '4px',
                }}
              >
                {item.name}
              </h4>
              <p
                className="font-body text-white"
                style={{
                  fontSize: '13px',
                  opacity: 0.5,
                  fontWeight: 400,
                }}
              >
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

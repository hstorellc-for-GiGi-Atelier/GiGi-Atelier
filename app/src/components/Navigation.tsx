import { useRef, useState } from 'react';

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 mix-blend-difference"
      style={{ padding: '24px 32px' }}
    >
      <div className="flex items-center justify-between">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-white text-xl tracking-wider uppercase"
          style={{ fontWeight: 500, letterSpacing: '0.1em' }}
        >
          GIGi atelier
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('services')}
            className="font-display text-white text-sm uppercase tracking-widest hover:opacity-60 transition-opacity"
            style={{ fontWeight: 400, letterSpacing: '0.08em' }}
          >
            alterations
          </button>
          <button
            onClick={() => scrollToSection('archive')}
            className="font-display text-white text-sm uppercase tracking-widest hover:opacity-60 transition-opacity"
            style={{ fontWeight: 400, letterSpacing: '0.08em' }}
          >
            process
          </button>
          <button
            onClick={() => scrollToSection('footer')}
            className="font-display text-black text-sm uppercase tracking-widest bg-white hover:bg-opacity-90 transition-all"
            style={{
              fontWeight: 500,
              letterSpacing: '0.08em',
              padding: '10px 24px',
              borderRadius: '100px',
            }}
          >
            book now
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 h-px bg-white transition-transform"
            style={{
              transform: menuOpen ? 'rotate(45deg) translateY(3.5px)' : 'none',
            }}
          />
          <span
            className="block w-6 h-px bg-white transition-transform"
            style={{
              transform: menuOpen ? 'rotate(-45deg) translateY(-3.5px)' : 'none',
              opacity: menuOpen ? 1 : 1,
            }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black flex flex-col items-center justify-center gap-8"
          style={{ zIndex: 40 }}
        >
          <button
            onClick={() => scrollToSection('services')}
            className="font-display text-white text-2xl uppercase tracking-widest"
          >
            alterations
          </button>
          <button
            onClick={() => scrollToSection('archive')}
            className="font-display text-white text-2xl uppercase tracking-widest"
          >
            process
          </button>
          <button
            onClick={() => scrollToSection('footer')}
            className="font-display text-black text-2xl uppercase tracking-widest bg-white"
            style={{ padding: '12px 32px', borderRadius: '100px' }}
          >
            book now
          </button>
        </div>
      )}
    </nav>
  );
}

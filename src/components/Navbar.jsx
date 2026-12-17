import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import {
  motion as Motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { navLinks, profile } from '../data/portfolioData';

const Navbar = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [pendingId, setPendingId] = useState(null);
  const pendingTimerRef = useRef(null);

  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  // Subtle 3D tilt values driven by pointer position across the floating bar
  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const rotateX = useSpring(tiltXRaw, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(tiltYRaw, { stiffness: 220, damping: 22 });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (pendingTimerRef.current) clearTimeout(pendingTimerRef.current);
    };
  }, []);

  const mappedActive = activeSection === 'education' ? 'projects' : activeSection;
  const currentNavId = pendingId || mappedActive;
  const activeLabel = navLinks.find((l) => l.id === currentNavId)?.label || 'Home';

  const handleLinkClick = (id) => {
    setPendingId(id);
    setMobileOpen(false);
    if (pendingTimerRef.current) clearTimeout(pendingTimerRef.current);
    pendingTimerRef.current = setTimeout(() => {
      setPendingId(null);
    }, 700);
  };

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType === 'touch' || window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltYRaw.set(px * 5);
    tiltXRaw.set(-py * 6);
  };

  const handlePointerLeave = () => {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
    setHoveredId(null);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none"
      style={{ perspective: '1100px' }}
    >
      <Motion.div
        initial={{ y: -20, opacity: 0, rotateX: -12 }}
        animate={{ y: 0, opacity: 1, rotateX: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`pointer-events-auto relative mx-auto rounded-full border transition-[max-width,background-color,box-shadow] duration-300 overflow-hidden ${
          isScrolled
            ? 'max-w-[calc(100%-1.5rem)] sm:max-w-xl md:max-w-4xl bg-[#F5F1EB]/92 backdrop-blur-md border-[#DED5CA] shadow-[0_12px_28px_rgba(37,37,37,0.10),inset_0_1px_0_rgba(255,255,255,0.75)]'
            : 'max-w-full md:max-w-6xl bg-[#F5F1EB]/82 backdrop-blur-sm border-[#DED5CA]/90 shadow-[0_6px_18px_rgba(37,37,37,0.05),inset_0_1px_0_rgba(255,255,255,0.65)]'
        }`}
      >
        <div
          className={`px-3 sm:px-4 flex items-center justify-between gap-2 transition-[padding] duration-300 ${
            isScrolled ? 'py-1.5 md:py-2' : 'py-2'
          }`}
        >
          {/* 3D Flip Brand */}
          <Motion.a
            href="#home"
            onClick={() => handleLinkClick('home')}
            whileHover="hover"
            className="inline-flex items-center gap-1 pl-1.5 pr-3 py-1 rounded-full group"
            style={{ perspective: '400px' }}
          >
            <Motion.img
              src={profile.logo}
              alt={`${profile.brand} logo`}
              variants={{
                hover: { rotateY: 180, scale: 1.08 },
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="h-6 md:h-7 w-auto object-contain"
            />
            <span className="font-display text-sm font-bold tracking-tight text-[#252525]">
              {profile.brand}
            </span>
          </Motion.a>

          {/* Desktop 3D Recessed Track + Raised Keycap Dock */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden md:flex items-center gap-0.5 px-1.5 py-1 rounded-full bg-[#E8DCCB]/55 border border-[#DED5CA]/80 shadow-[inset_0_1px_3px_rgba(37,37,37,0.08)]"
          >
            {navLinks.map((link) => {
              const isActive = currentNavId === link.id;
              const isHovered = hoveredId === link.id && !isActive;

              return (
                <Motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  onMouseEnter={() => setHoveredId(link.id)}
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                  whileTap={{ scale: 0.96 }}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#F5F1EB]'
                      : isHovered
                        ? 'text-[#252525]'
                        : 'text-[#77716B]'
                  }`}
                >
                  {isHovered && (
                    <Motion.span
                      layoutId="navHoverPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#F5F1EB] shadow-[0_2px_8px_rgba(37,37,37,0.08),inset_0_1px_0_rgba(255,255,255,0.85)]"
                    />
                  )}
                  {isActive && (
                    <Motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                      className="absolute inset-0 rounded-full bg-[#252525] shadow-[0_4px_12px_rgba(37,37,37,0.28),inset_0_1px_0_rgba(255,255,255,0.16)]"
                    />
                  )}

                  {/* 3D Vertical Slot Flip Label */}
                  <span
                    className="relative z-10 block overflow-hidden h-4 leading-4"
                    style={{ perspective: '400px' }}
                  >
                    <Motion.span
                      className="block"
                      variants={{
                        rest: { y: 0, rotateX: 0, opacity: 1 },
                        hover: { y: '-100%', rotateX: 75, opacity: 0 },
                      }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'bottom center' }}
                    >
                      {link.label}
                    </Motion.span>
                    <Motion.span
                      aria-hidden="true"
                      className="block absolute inset-0 font-semibold"
                      variants={{
                        rest: { y: '100%', rotateX: -75, opacity: 0 },
                        hover: { y: 0, rotateX: 0, opacity: 1 },
                      }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'top center' }}
                    >
                      {link.label}
                    </Motion.span>
                  </span>
                </Motion.a>
              );
            })}
          </nav>

          {/* Desktop 3D Tactile CTA */}
          <Motion.a
            href="#contact"
            onClick={() => handleLinkClick('contact')}
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ y: 1, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 22 }}
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#252525] text-[#F5F1EB] hover:bg-[#3a3734] shadow-[0_4px_12px_rgba(37,37,37,0.24),inset_0_1px_0_rgba(255,255,255,0.18)]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#BFA990]" />
          </Motion.a>

          {/* Mobile active label + 3D flip toggle */}
          <div className="md:hidden flex items-center gap-2">
            <div style={{ perspective: '400px' }}>
              <AnimatePresence mode="wait">
                <Motion.span
                  key={activeLabel}
                  initial={{ opacity: 0, rotateX: -65, y: 4 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  exit={{ opacity: 0, rotateX: 65, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="inline-block px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#E8DCCB]/85 text-[#252525] shadow-[inset_0_1px_2px_rgba(37,37,37,0.06)]"
                >
                  {activeLabel}
                </Motion.span>
              </AnimatePresence>
            </div>

            <Motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="p-2 rounded-full bg-[#252525] text-[#F5F1EB] shadow-[0_4px_10px_rgba(37,37,37,0.22),inset_0_1px_0_rgba(255,255,255,0.16)]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <Motion.span
                  key={mobileOpen ? 'close' : 'menu'}
                  initial={{ rotateY: -90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: 90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="block"
                >
                  {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </Motion.span>
              </AnimatePresence>
            </Motion.button>
          </div>
        </div>

        {/* Subtle integrated scroll progress hairline */}
        <Motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="h-[2px] w-full origin-left bg-[#BFA990]"
        />
      </Motion.div>

      {/* Mobile 3D Hinge Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <Motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, rotateX: -16, y: -8 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, rotateX: -16, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top center' }}
            className="pointer-events-auto md:hidden max-w-6xl mx-auto mt-2.5 rounded-2xl bg-[#F5F1EB]/95 backdrop-blur-md border border-[#DED5CA] shadow-[0_18px_40px_rgba(37,37,37,0.14),inset_0_1px_0_rgba(255,255,255,0.8)] p-3"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {navLinks.map((link, idx) => {
                const isActive = currentNavId === link.id;
                return (
                  <Motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    initial={{ opacity: 0, rotateX: -30, y: 6 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.03 }}
                    onClick={() => handleLinkClick(link.id)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-[#252525] text-[#F5F1EB] shadow-[0_4px_12px_rgba(37,37,37,0.22),inset_0_1px_0_rgba(255,255,255,0.16)]'
                        : 'bg-white/80 text-[#252525] border border-[#DED5CA]/80 shadow-[0_2px_6px_rgba(37,37,37,0.04)] hover:bg-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className={isActive ? 'text-[#BFA990]' : 'text-[#77716B]'}>
                      0{idx + 1}
                    </span>
                  </Motion.a>
                );
              })}
            </div>
          </Motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

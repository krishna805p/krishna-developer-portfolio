import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';

const HOME_SECTIONS = [
  { id: 'hero', label: 'Hero' },
  { id: 'featured-projects', label: 'Projects' },
  { id: 'engineering-focus', label: 'Focus' },
  { id: 'home-cta', label: 'Contact' },
];

export default function ScrollProgress() {
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    if (pathname !== '/') return undefined;

    const elements = HOME_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      {/* Top thin scroll-progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-16 inset-x-0 z-40 h-[2px] bg-white/[0.04] pointer-events-none"
      >
        <motion.div
          style={{ scaleX }}
          className="h-full origin-left bg-gradient-to-r from-[#9270FF] via-[#7055FF] to-[#55C7FF] shadow-[0_0_12px_rgba(146,112,255,0.75)]"
        />
      </div>

      {/* Desktop section marker rail on Home */}
      {pathname === '/' && (
        <aside
          aria-label="Section progress"
          className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-3"
        >
          {HOME_SECTIONS.map((section) => {
            const active = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-label={`Jump to ${section.label}`}
                className="group flex items-center gap-2.5 py-0.5"
              >
                <span
                  className={`font-mono text-[10px] uppercase tracking-wider transition-all duration-200 ${
                    active
                      ? 'text-[#F5F3FF] opacity-100 translate-x-0'
                      : 'text-[#9896A8] opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0'
                  }`}
                >
                  {section.label}
                </span>
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    active
                      ? 'h-2.5 w-2.5 bg-[#55C7FF] shadow-[0_0_10px_rgba(85,199,255,0.85)]'
                      : 'h-1.5 w-1.5 bg-white/20 group-hover:bg-[#9270FF]'
                  }`}
                />
              </a>
            );
          })}
        </aside>
      )}
    </>
  );
}

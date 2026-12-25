import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#08090D]/80 backdrop-blur-xl border-b border-white/[0.07]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4"
      >
        <Link
          to="/"
          className="group flex items-center gap-3 text-[#F5F3FF] focus-visible:outline-none"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-[#10121A] border border-white/10 font-mono text-xs font-semibold tracking-wider text-[#F5F3FF] transition-colors group-hover:border-[#9270FF]/50">
            <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#9270FF]/20 to-[#55C7FF]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative">{PROFILE.shortName}</span>
          </span>
          <span className="font-display text-sm sm:text-base font-semibold tracking-tight">
            {PROFILE.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 rounded-full bg-[#10121A]/85 border border-white/[0.07] p-1 backdrop-blur-md">
          {NAV_ITEMS.map((item) => {
            const isProjectsSubroute =
              item.to === '/projects' && location.pathname.startsWith('/projects/');
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => {
                  const active = isActive || isProjectsSubroute;
                  return `relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
                    active ? 'text-[#F5F3FF]' : 'text-[#9896A8] hover:text-[#F5F3FF]'
                  }`;
                }}
              >
                {({ isActive }) => {
                  const active = isActive || isProjectsSubroute;
                  return (
                    <>
                      {active && (
                        <motion.span
                          layoutId="navbar-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#171A25] border border-white/10 shadow-[0_0_20px_-6px_rgba(146,112,255,0.45)]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </>
                  );
                }}
              </NavLink>
            );
          })}
        </div>

        {/* Desktop Right Action */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Krishna Pathania on GitHub"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#9896A8] hover:text-[#F5F3FF] bg-[#10121A]/80 border border-white/[0.07] hover:border-white/15 transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3 opacity-60" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#10121A] border border-white/10 text-[#F5F3FF] hover:border-[#9270FF]/50 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden bg-[#08090D]/95 backdrop-blur-2xl border-b border-white/[0.08] px-5 py-5"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isProjectsSubroute =
                  item.to === '/projects' && location.pathname.startsWith('/projects/');
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => {
                      const active = isActive || isProjectsSubroute;
                      return `flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        active
                          ? 'bg-[#171A25] text-[#F5F3FF] border border-[#9270FF]/30'
                          : 'text-[#9896A8] hover:text-[#F5F3FF] hover:bg-[#10121A]'
                      }`;
                    }}
                  >
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium text-[#F5F3FF] bg-[#10121A] border border-white/[0.08]"
              >
                <span className="inline-flex items-center gap-2">
                  <GithubIcon className="w-4 h-4 text-[#9270FF]" />
                  GitHub Profile
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#9896A8]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

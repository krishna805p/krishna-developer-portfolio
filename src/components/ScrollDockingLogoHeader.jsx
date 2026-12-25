import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import ProjectLogoMark from './ProjectLogoMark';
import { GithubIcon } from './BrandIcons';

export default function ScrollDockingLogoHeader({ project, transformDistance = 300 }) {
  const prefersReduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [isDocked, setIsDocked] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    const onScroll = () => setIsDocked(window.scrollY > transformDistance * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      mq.removeEventListener('change', sync);
      window.removeEventListener('scroll', onScroll);
    };
  }, [transformDistance]);

  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, {
    stiffness: 260,
    damping: 32,
    mass: 0.4,
  });

  // Normalize scroll from 0px (hero) to transformDistance (default 300px, within 250–350px)
  const rawProgress = useTransform(smoothScroll, [0, transformDistance], [0, 1]);

  // Single logo element transforms continuously from large hero position into top-left header slot
  const logoSize = isMobile ? 76 : 108;
  const dockedScale = isMobile ? 34 / logoSize : 36 / logoSize;
  const startY = isMobile ? 72 : 96;
  const startX = isMobile ? 0 : 4;

  const scale = useTransform(rawProgress, [0, 1], [1, dockedScale]);
  const x = useTransform(rawProgress, [0, 1], [startX, 0]);
  const y = useTransform(rawProgress, [0, 1], [startY, 0]);
  const borderRadius = useTransform(rawProgress, [0, 1], [24, 10]);
  const glowOpacity = useTransform(rawProgress, [0, 0.85, 1], [0.9, 0.25, 0]);
  const barOpacity = useTransform(rawProgress, [0.4, 0.95], [0, 1]);
  const edgeOpacity = useTransform(rawProgress, [0.55, 1], [0, 1]);
  const barTitleX = useTransform(rawProgress, [0.4, 1], [-14, 0]);

  if (prefersReduced) {
    return (
      <div className="sticky top-16 z-30 border-b border-white/[0.07] bg-[#08090D]/90 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-9 h-9 rounded-lg bg-[#10121A] border border-white/10 p-1 shrink-0"
              style={{ borderColor: `${project.theme.accent}45` }}
            >
              <ProjectLogoMark
                type={project.theme.diagramType}
                accent={project.theme.accent}
                secondary={project.theme.secondary}
              />
            </div>
            <span className="font-display text-sm sm:text-base font-semibold text-[#F5F3FF] truncate">
              {project.shortTitle}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#9896A8] hover:text-[#F5F3FF] bg-[#10121A] border border-white/[0.08]"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#08090D] bg-[#55C7FF] hover:bg-[#7AD4FF]"
              >
                <span>Live</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Sticky compact project header bar (fades in as the logo docks) */}
      <motion.div
        style={{ opacity: barOpacity }}
        className={`fixed top-16 inset-x-0 z-30 h-14 bg-[#08090D]/85 backdrop-blur-xl border-b border-white/[0.08] ${
          isDocked ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-full flex items-center justify-between gap-4">
          {/* Reserve space on the left for the docked logo mark */}
          <motion.div
            style={{ x: barTitleX }}
            className="flex items-center gap-3 min-w-0 pl-12"
          >
            <span className="font-display text-sm sm:text-base font-semibold text-[#F5F3FF] truncate">
              {project.shortTitle}
            </span>
            {project.status === 'In Progress' && (
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#55C7FF]/10 text-[#55C7FF] border border-[#55C7FF]/30 shrink-0">
                In Progress
              </span>
            )}
          </motion.div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#9896A8] hover:text-[#F5F3FF] bg-[#10121A] border border-white/[0.08] hover:border-white/20 transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#08090D] bg-[#55C7FF] hover:bg-[#7AD4FF] transition-colors"
              >
                <span>Go to Website</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
        {/* Restrained luminous bottom edge */}
        <motion.div
          aria-hidden="true"
          style={{
            opacity: edgeOpacity,
            background: `linear-gradient(90deg, ${project.theme.accent}80 0%, ${project.theme.secondary}66 45%, transparent 100%)`,
          }}
          className="absolute bottom-0 inset-x-0 h-px pointer-events-none"
        />
      </motion.div>

      {/* Single continuously transforming project logo */}
      <div
        aria-hidden="true"
        className="fixed top-16 inset-x-0 z-[35] h-14 pointer-events-none"
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-full flex items-center">
          <motion.div
            style={{
              width: logoSize,
              height: logoSize,
              scale,
              x,
              y,
              borderRadius,
              transformOrigin: 'left center',
              borderColor: `${project.theme.accent}60`,
            }}
            className="relative flex items-center justify-center bg-[#10121A]/95 border p-2.5 sm:p-3.5 backdrop-blur-md will-change-transform"
          >
            {/* Ambient glow that softens as logo docks */}
            <motion.div
              style={{
                opacity: glowOpacity,
                background: `radial-gradient(circle, ${project.theme.accent}55 0%, ${project.theme.secondary}22 45%, transparent 72%)`,
              }}
              className="absolute -inset-6 rounded-full blur-2xl -z-10 pointer-events-none"
            />
            <ProjectLogoMark
              type={project.theme.diagramType}
              accent={project.theme.accent}
              secondary={project.theme.secondary}
            />
          </motion.div>
        </div>
      </div>
    </>
  );
}

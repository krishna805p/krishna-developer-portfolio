import { memo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import ClickSpark from './reactbits/ClickSpark';
import DecryptedText from './reactbits/DecryptedText';
import GlowBox from './GlowBox';
import ProjectVisual from './ProjectVisual';
import { GithubIcon } from './BrandIcons';
import { usePixelNavigate } from './PixelRouteOverlay';

function ProjectCard({ project, index = 0 }) {
  const cardRef = useRef(null);
  const rafRef = useRef(0);
  const pixelNavigate = usePixelNavigate();
  const isInProgress = project.status === 'In Progress';
  const baseDelay = index * 0.08;

  const handleOpenProject = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    pixelNavigate(`/projects/${project.slug}`);
  };

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const { clientX, clientY } = e;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const px = (clientX - rect.left) / rect.width - 0.5;
      const py = (clientY - rect.top) / rect.height - 0.5;
      const rx = (-py * 4.5).toFixed(2);
      const ry = (px * 4.5).toFixed(2);
      el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: baseDelay, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className="h-full"
    >
      <GlowBox
        variant="project"
        borderRadius={16}
        glowColor={
          project.theme.accent === '#55C7FF' || project.theme.accent === '#38BDF8'
            ? '199 100 67'
            : '255 100 72'
        }
        className="h-full"
        contentClassName="h-full"
      >
        <SpotlightCard
          theme="dark"
          spotlightColor={project.theme.accent}
          intensity={0.18}
          spotlightSize={300}
          borderGlow={0.75}
          style={{
            '--spotlight-card-surface': 'transparent',
            '--spotlight-card-border': 'transparent',
            '--spotlight-card-shadow': 'none',
          }}
          className="h-full rounded-2xl p-6 flex flex-col justify-between gap-6"
        >
          <div className="space-y-5">
            {/* Stage 2: Header badge + Visual diagram */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: baseDelay + 0.08 }}
              className="flex items-center justify-between gap-3"
            >
              <span className="font-mono text-xs text-[#9896A8]">
                <DecryptedText
                  text={`${project.number} / ${project.categoryLabel || project.category}`}
                  animateOn="view"
                  speed={32}
                  maxIterations={6}
                  sequential={true}
                  scrambleColor="#9270FF"
                />
              </span>
              {isInProgress ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#55C7FF]/10 text-[#55C7FF] border border-[#55C7FF]/30 shrink-0">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#55C7FF] animate-pulse"
                    aria-hidden="true"
                  />
                  In Progress
                </span>
              ) : (
                <span
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border shrink-0"
                  style={{
                    color: project.theme.accent,
                    backgroundColor: project.theme.badgeBg,
                    borderColor: project.theme.badgeBorder,
                  }}
                >
                  {project.liveUrl ? 'Live + Source' : 'Open Source'}
                </span>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: baseDelay + 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectVisual
                type={project.theme.diagramType}
                accent={project.theme.accent}
                secondary={project.theme.secondary}
              />
            </motion.div>

            {/* Stage 3: Title, Description, Tech tags */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: baseDelay + 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <div className="space-y-2.5">
                <h3 className="font-display text-xl font-semibold text-[#F5F3FF] leading-snug">
                  <Link
                    to={`/projects/${project.slug}`}
                    onClick={handleOpenProject}
                    className="hover:text-[#9270FF] transition-colors focus-visible:outline-none"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="text-sm text-[#9896A8] leading-relaxed">{project.description}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono text-[#F5F3FF]/85 bg-[#171A25] border border-white/[0.06]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.35, delay: baseDelay + 0.24 }}
            className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3"
          >
            <Link
              to={`/projects/${project.slug}`}
              onClick={handleOpenProject}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F3FF] hover:text-[#9270FF] transition-colors"
            >
              <span>View Project Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex items-center gap-2">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code on GitHub`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#9896A8] hover:text-[#F5F3FF] bg-[#171A25] border border-white/[0.07] hover:border-white/20 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              {project.liveUrl && (
                <ClickSpark
                  sparkColor={['#9270FF', '#55C7FF', '#F5F3FF']}
                  sparkSize={9}
                  sparkRadius={20}
                  sparkCount={7}
                  duration={380}
                >
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Go to ${project.title} live website`}
                    className="group inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#08090D] bg-[#55C7FF] hover:bg-[#7AD4FF] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span>Go to Website</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </ClickSpark>
              )}
            </div>
          </motion.div>
        </SpotlightCard>
      </GlowBox>
    </motion.div>
  );
}

export default memo(ProjectCard);

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lightbulb,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import DecryptedText from '../components/reactbits/DecryptedText';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import ClickSpark from '../components/reactbits/ClickSpark';
import ScrollExpand from '../components/reactbits/ScrollExpand';
import ProjectVisual from '../components/ProjectVisual';
import ReadingProgress from '../components/architecture/ReadingProgress';
import ProjectTechCards from '../components/ProjectTechCards';

const ArchitectureCanvas = lazy(() =>
  import('../components/architecture/ArchitectureCanvas')
);

function LazyArchitectureSection({ slug }) {
  const hostRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="min-h-[320px]">
      {shouldLoad ? (
        <Suspense
          fallback={
            <div className="h-[320px] rounded-2xl bg-[#0B0D14] border border-white/[0.07] flex items-center justify-center text-xs font-mono text-[#9896A8]">
              Loading interactive architecture…
            </div>
          }
        >
          <ArchitectureCanvas slug={slug} />
        </Suspense>
      ) : (
        <div className="h-[320px] rounded-2xl bg-[#0B0D14] border border-white/[0.07] flex items-center justify-center text-xs font-mono text-[#9896A8]">
          Interactive architecture loads as you scroll
        </div>
      )}
    </div>
  );
}
import ScrollDockingLogoHeader from '../components/ScrollDockingLogoHeader';
import BlueprintSection from '../components/BlueprintSection';
import GlowBox from '../components/GlowBox';
import { GithubIcon } from '../components/BrandIcons';
import { usePixelNavigate } from '../components/PixelRouteOverlay';
import { PROJECTS } from '../data/projects';
import { getProjectVisualSvgUri } from '../data/projectSvgDataUri';

function FeatureStatusBadge({ status }) {
  if (status === 'In Progress') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#55C7FF]/10 text-[#55C7FF] border border-[#55C7FF]/30 shrink-0">
        <Clock className="w-3 h-3" />
        In Progress
      </span>
    );
  }
  if (status === 'Planned') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#9270FF]/10 text-[#C4B5FD] border border-[#9270FF]/30 shrink-0">
        <Sparkles className="w-3 h-3" />
        Planned
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 shrink-0">
      <CheckCircle2 className="w-3 h-3" />
      Developed
    </span>
  );
}

function SectionLabel({ text }) {
  return (
    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#55C7FF]">
      <span
        className="h-1.5 w-1.5 rounded-full bg-[#9270FF] shadow-[0_0_8px_#9270FF]"
        aria-hidden="true"
      />
      <DecryptedText
        text={text}
        animateOn="view"
        speed={35}
        maxIterations={6}
        sequential={true}
        scrambleColor="#9270FF"
      />
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const pixelNavigate = usePixelNavigate();
  const [compactVisual, setCompactVisual] = useState(false);
  const [openNote, setOpenNote] = useState(0);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setCompactVisual(mobileQuery.matches || motionQuery.matches);
    sync();
    mobileQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);
    return () => {
      mobileQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    setOpenNote(0);
  }, [slug]);

  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PROJECTS[index] : null;

  if (!project) {
    return (
      <div className="pt-32 pb-24 max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-6">
        <p className="font-mono text-xs uppercase tracking-widest text-[#55C7FF]">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3FF]">
          Project not found
        </h1>
        <p className="text-[#9896A8]">
          The project you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#9270FF] text-[#08090D] font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];
  const isInProgress = project.status === 'In Progress';
  const glowColor =
    project.theme.accent === '#55C7FF' || project.theme.accent === '#38BDF8'
      ? '199 100 67'
      : '255 100 72';

  return (
    <div className="pt-20 pb-24">
      <ReadingProgress key={slug} />
      <ScrollDockingLogoHeader project={project} />

      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Back & Hero Header */}
        <div className="space-y-8">
          <div className="flex items-center justify-end pt-2">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm text-[#9896A8] hover:text-[#F5F3FF] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all projects</span>
            </Link>
          </div>

          {/* Reserved vertical space where the large hero logo docks at scrollY = 0 */}
          <div className="h-24 sm:h-32" aria-hidden="true" />

          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-[#9896A8]">
                Case Study {project.number}
              </span>
              <span
                className="px-3 py-1 rounded-full text-xs font-medium border"
                style={{
                  color: project.theme.accent,
                  backgroundColor: project.theme.badgeBg,
                  borderColor: project.theme.badgeBorder,
                }}
              >
                <DecryptedText
                  text={project.categoryLabel || project.category}
                  animateOn="view"
                  speed={32}
                  maxIterations={6}
                  sequential={true}
                  scrambleColor="#9270FF"
                />
              </span>
              {isInProgress && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#55C7FF]/10 text-[#55C7FF] border border-[#55C7FF]/30">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#55C7FF] animate-pulse"
                    aria-hidden="true"
                  />
                  In Progress
                </span>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F3FF] leading-tight">
              {project.title}
            </h1>

            <p className="text-lg text-[#9896A8] leading-relaxed max-w-3xl">
              {project.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ClickSpark
                sparkColor={['#9270FF', '#55C7FF', '#F5F3FF']}
                sparkSize={9}
                sparkRadius={20}
                sparkCount={7}
                duration={380}
              >
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#10121A] hover:bg-[#171A25] text-[#F5F3FF] font-medium text-sm border border-white/[0.12] transition-colors"
                >
                  <GithubIcon className="w-4 h-4 text-[#9270FF]" />
                  <span>View on GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </ClickSpark>

              {project.liveUrl && (
                <ClickSpark
                  sparkColor={['#9270FF', '#55C7FF', '#F5F3FF']}
                  sparkSize={10}
                  sparkRadius={22}
                  sparkCount={8}
                  duration={420}
                >
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#55C7FF] hover:bg-[#7AD4FF] text-[#08090D] font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span>Go to Website</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </ClickSpark>
              )}
            </div>
          </header>

          {/* Expanding Visual */}
          {compactVisual ? (
            <GlowBox
              variant="project"
              animated={true}
              borderRadius={16}
              glowColor={glowColor}
              contentClassName="p-4 sm:p-6"
            >
              <ProjectVisual
                type={project.theme.diagramType}
                accent={project.theme.accent}
                secondary={project.theme.secondary}
              />
            </GlowBox>
          ) : (
            <GlowBox
              variant="project"
              animated={true}
              borderRadius={16}
              glowColor={glowColor}
              contentClassName="overflow-hidden rounded-2xl"
            >
              <ScrollExpand
                src={getProjectVisualSvgUri(
                  project.theme.diagramType,
                  project.theme.accent,
                  project.theme.secondary
                )}
                alt={`${project.title} architecture diagram`}
                scrollHint="Scroll to expand visual"
                startWidth={68}
                startHeight={68}
                startRadius={20}
                endRadius={12}
                mediaZoom={1.15}
                scrollDistance={0.3}
                holdDistance={0.04}
                useWindowScroll={true}
                overlayScrim={0.25}
              />
            </GlowBox>
          )}
        </div>

        {/* A. Project Overview & B. Problem Statement + Objectives */}
        <BlueprintSection showCircuit={true} className="pt-12 space-y-10">
          <div className="space-y-4">
            <SectionLabel text="01 · Project Overview" />
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3FF]">
              What this system does &amp; why it was built
            </h2>
            <p className="text-base text-[#9896A8] leading-relaxed max-w-4xl">
              {project.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <GlowBox
              variant="soft"
              borderRadius={16}
              className="md:col-span-6 h-full"
              contentClassName="p-6 space-y-3 h-full"
            >
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F3FF]">
                <Target className="w-4 h-4 text-[#9270FF]" />
                <span>Problem Statement</span>
              </div>
              <p className="text-sm text-[#9896A8] leading-relaxed">
                {project.problemStatement}
              </p>
            </GlowBox>

            <GlowBox
              variant="soft"
              borderRadius={16}
              className="md:col-span-6 h-full"
              contentClassName="p-6 space-y-3 h-full"
            >
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F3FF]">
                <Users className="w-4 h-4 text-[#55C7FF]" />
                <span>Who Benefits</span>
              </div>
              <p className="text-sm text-[#9896A8] leading-relaxed">
                {project.whoBenefits}
              </p>
            </GlowBox>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-lg font-semibold text-[#F5F3FF]">
              Core Objectives
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.objectives.map((obj) => (
                <div
                  key={obj}
                  className="flex items-start gap-3 rounded-xl bg-[#10121A] border border-white/[0.07] p-4 text-sm text-[#9896A8]"
                >
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: project.theme.accent }}
                  />
                  <span>{obj}</span>
                </div>
              ))}
            </div>
          </div>
        </BlueprintSection>

        {/* C. Key Features */}
        <BlueprintSection showCircuit={true} className="pt-12 space-y-8">
          <div className="space-y-3">
            <SectionLabel text="02 · Key Features" />
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3FF]">
              Feature breakdown &amp; implementation status
            </h2>
          </div>

          <AnimatedContent
            distance={20}
            duration={0.5}
            stagger={0.05}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {project.features.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl bg-[#10121A] border border-white/[0.07] hover:border-white/20 p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-base font-semibold text-[#F5F3FF]">
                      {feat.title}
                    </h3>
                    <FeatureStatusBadge status={feat.status} />
                  </div>
                  <p className="text-sm text-[#9896A8] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-[#55C7FF]">{feat.component}</span>
                  <div className="flex flex-wrap gap-1">
                    {feat.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-[#171A25] text-[#F5F3FF]/80 border border-white/[0.06]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </AnimatedContent>
        </BlueprintSection>

        {/* D. Interactive System Architecture */}
        <BlueprintSection showGrid={true} showCircuit={true} className="pt-12 space-y-6">
          <div className="space-y-3">
            <SectionLabel text="03 · Under the Hood" />
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3FF]">
              Under the Hood — System Architecture
            </h2>
          </div>

          <LazyArchitectureSection slug={project.slug} />
        </BlueprintSection>

        {/* E. How It Works — Step-by-Step Workflow */}
        <BlueprintSection showCircuit={true} className="pt-12 space-y-8">
          <div className="space-y-3">
            <SectionLabel text="04 · How It Works" />
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3FF]">
              Step-by-step processing workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.workflowPipelines.map((pipeline) => (
              <GlowBox
                key={pipeline.label}
                variant="soft"
                borderRadius={16}
                backgroundColor="#10121A"
                contentClassName="p-6 space-y-5"
              >
                <div className="flex items-center gap-2 border-b border-white/[0.06] pb-3">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: pipeline.accent }}
                  />
                  <h3 className="font-display text-base font-semibold text-[#F5F3FF]">
                    {pipeline.label}
                  </h3>
                </div>

                <ol className="relative pl-6 space-y-4 border-l border-white/[0.1]">
                  {pipeline.steps.map((step, i) => (
                    <li key={step.title} className="relative">
                      <span
                        className="absolute -left-[33px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#08090D] border text-[10px] font-mono font-semibold"
                        style={{
                          borderColor: pipeline.accent,
                          color: pipeline.accent,
                        }}
                      >
                        {i + 1}
                      </span>
                      <div className="text-sm font-semibold text-[#F5F3FF]">{step.title}</div>
                      <p className="text-xs text-[#9896A8] leading-relaxed mt-0.5">
                        {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </GlowBox>
            ))}
          </div>
        </BlueprintSection>

        {/* F. Detailed Technologies Used */}
        <BlueprintSection showCircuit={true} className="pt-12 space-y-8">
          <div className="space-y-3">
            <SectionLabel text="05 · Technologies Used" />
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3FF]">
              Stack breakdown &amp; component roles
            </h2>
          </div>

          <ProjectTechCards
            techStack={project.techStack}
            accent={project.theme.accent}
          />
        </BlueprintSection>

        {/* G. Technical Implementation (Expandable) & H. Challenges and Learning */}
        <BlueprintSection showCircuit={true} className="pt-12 space-y-10">
          <div className="space-y-3">
            <SectionLabel text="06 · Implementation & Learning" />
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3FF]">
              Technical decisions, challenges &amp; takeaways
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Expandable Implementation Notes */}
            <div className="lg:col-span-6 space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#F5F3FF]">
                Technical Implementation
              </h3>
              {project.implementationNotes.map((note, idx) => {
                const isOpen = openNote === idx;
                return (
                  <div
                    key={note.title}
                    className="rounded-xl bg-[#10121A] border border-white/[0.08] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenNote(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left text-sm font-semibold text-[#F5F3FF] hover:bg-[#171A25]/60 transition-colors"
                    >
                      <span>{note.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#9896A8] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#55C7FF]' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-4 text-sm text-[#9896A8] leading-relaxed border-t border-white/[0.05] pt-3">
                            {note.detail}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Challenges & Learning */}
            <div className="lg:col-span-6 space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#F5F3FF]">
                Challenges &amp; What I Learned
              </h3>
              {project.challenges.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl bg-[#10121A] border border-white/[0.08] p-5 space-y-2"
                >
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F3FF]">
                    <Lightbulb className="w-4 h-4 text-[#9270FF]" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-sm text-[#9896A8] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </BlueprintSection>

        {/* I. Project Links & Next Project */}
        <div className="pt-10 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#10121A] hover:bg-[#171A25] text-sm font-medium text-[#F5F3FF] border border-white/[0.1] transition-colors"
            >
              <GithubIcon className="w-4 h-4 text-[#9270FF]" />
              <span>GitHub Repository</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#55C7FF] hover:bg-[#7AD4FF] text-sm font-semibold text-[#08090D] transition-colors"
              >
                <span>Go to Website</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>

          <Link
            to={`/projects/${nextProject.slug}`}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              pixelNavigate(`/projects/${nextProject.slug}`);
            }}
            className="inline-flex items-center gap-2 font-display text-base sm:text-lg font-semibold text-[#F5F3FF] hover:text-[#9270FF] transition-colors"
          >
            <span className="text-xs font-mono uppercase tracking-wider text-[#9896A8] mr-1">
              Next:
            </span>
            <span>{nextProject.shortTitle}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

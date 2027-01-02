import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Cpu, Layers, Sparkles } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import BlurText from '../components/reactbits/BlurText';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import Magnet from '../components/reactbits/Magnet';
import DecryptedText from '../components/reactbits/DecryptedText';
import ClickSpark from '../components/reactbits/ClickSpark';
import ScrollExpand from '../components/reactbits/ScrollExpand';
import GlowBox from '../components/GlowBox';
import BlueprintSection from '../components/BlueprintSection';
import SectionHeading from '../components/SectionHeading';
import ErrorBoundary from '../components/ErrorBoundary';
import ProjectCard from '../components/ProjectCard';
import TechShowcase from '../components/TechShowcase';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { getProjectVisualSvgUri } from '../data/projectSvgDataUri';

const Antigravity = lazy(() => import('../components/reactbits/Antigravity'));

export default function Home() {
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setIsMobile(mobileQuery.matches);
      setReducedMotion(motionQuery.matches);
    };
    sync();
    mobileQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);
    return () => {
      mobileQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section id="hero" className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden bg-[#08090D]">
        {/* Static ambient fallback + subtle grid */}
        <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-70" />
        <div className="pointer-events-none absolute inset-0 ambient-glow" />

        {/* Interactive Antigravity WebGL Background */}
        {!reducedMotion && (
          <div className="absolute inset-0 z-0" aria-hidden="true">
            <ErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <Antigravity
                  count={isMobile ? 260 : 680}
                  magnetRadius={16}
                  ringRadius={15}
                  waveSpeed={0.35}
                  waveAmplitude={0.9}
                  particleSize={isMobile ? 1.35 : 1.45}
                  lerpSpeed={0.05}
                  colors={['#A78BFA', '#9B5CFF', '#38D9FF', '#438BFF', '#F5F3FF']}
                  colorMode="flow"
                  autoAnimate={true}
                  particleVariance={0.32}
                  particleShape="capsule"
                  fieldMode="repel"
                  fieldStrength={11}
                  ambient={0.82}
                  interactive={!isMobile}
                  clickRipple={!isMobile}
                  opacity={1}
                  maxDevicePixelRatio={2}
                />
              </Suspense>
            </ErrorBoundary>
          </div>
        )}

        {/* Light edge vignette preserving particle brightness while keeping hero text crisp */}
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'radial-gradient(circle at 28% 45%, rgba(8, 9, 13, 0.30) 0%, rgba(8, 9, 13, 0.14) 52%, rgba(8, 9, 13, 0.52) 100%)',
          }}
        />

        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pt-24 sm:pt-32 pb-12 flex-1 flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
            <div className="lg:col-span-8 space-y-7">
              {/* Availability / Status Label */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#10121A]/85 border border-white/[0.1] backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#55C7FF] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#55C7FF]" />
                </span>
                <span className="font-mono text-xs text-[#F5F3FF]/90 tracking-wide">
                  <DecryptedText
                    text={PROFILE.status}
                    animateOn="view"
                    speed={35}
                    maxIterations={6}
                    sequential={true}
                    scrambleColor="#9270FF"
                  />
                </span>
              </div>

              {/* Main Headline with React Bits BlurText */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F5F3FF] leading-[1.08]">
                <BlurText
                  text={PROFILE.headline}
                  animateBy="words"
                  delay={65}
                  stepDuration={0.35}
                  blur={8}
                  distance={24}
                  direction="top"
                  trigger="load"
                />
              </h1>

              {/* Short Intro */}
              <p className="text-base sm:text-lg text-[#9896A8] max-w-2xl leading-relaxed">
                I&apos;m <span className="text-[#F5F3FF] font-medium">{PROFILE.name}</span> —{' '}
                {PROFILE.intro}
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Magnet padding={70} magnetStrength={2.5} maxOffset={12} disabled={isMobile}>
                  <ClickSpark
                    sparkColor={['#9270FF', '#55C7FF', '#F5F3FF']}
                    sparkSize={10}
                    sparkRadius={24}
                    sparkCount={8}
                    duration={420}
                  >
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#9270FF] hover:bg-[#A285FF] text-[#08090D] font-semibold text-sm sm:text-base shadow-[0_0_32px_-8px_rgba(146,112,255,0.8)] transition-colors"
                    >
                      <span>Explore Projects</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </ClickSpark>
                </Magnet>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#10121A]/90 hover:bg-[#171A25] text-[#F5F3FF] font-medium text-sm sm:text-base border border-white/[0.12] hover:border-white/25 backdrop-blur-md transition-colors"
                >
                  <span>Contact Me</span>
                </Link>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Krishna Pathania's GitHub profile"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-sm font-medium text-[#9896A8] hover:text-[#F5F3FF] transition-colors"
                >
                  <GithubIcon className="w-4 h-4 text-[#55C7FF]" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Editorial Abstract Profile Card (No photo) */}
            <div className="lg:col-span-4 hidden sm:block">
              <GlowBox
                variant="featured"
                animated={true}
                borderRadius={16}
                backgroundColor="rgba(16, 18, 26, 0.82)"
                className="backdrop-blur-xl"
                contentClassName="p-6 space-y-5"
              >
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#9270FF]" />
                    <span className="font-mono text-xs uppercase tracking-wider text-[#9896A8]">
                      Developer Profile
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#55C7FF]">LPU · IN</span>
                </div>

                <div className="space-y-4 text-sm">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#9896A8]">
                      Role
                    </div>
                    <div className="mt-1 text-[#F5F3FF] font-medium">
                      AI &amp; Software Developer
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#9896A8]">
                      Education
                    </div>
                    <div className="mt-1 text-[#F5F3FF] font-medium">{PROFILE.degree}</div>
                    <div className="text-xs text-[#9896A8]">{PROFILE.university}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#9896A8]">
                      Core Focus
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {['RAG Systems', 'Machine Learning', 'FastAPI', 'React'].map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#171A25] text-[#F5F3FF]/90 border border-white/[0.07]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </GlowBox>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pb-6 flex items-center justify-between">
          <a
            href="#featured-projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#9896A8] hover:text-[#F5F3FF] transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#9270FF] animate-bounce" />
            <span>Scroll to explore</span>
          </a>
          <span className="hidden sm:inline font-mono text-[11px] text-[#9896A8]/70">
            Interactive particle field · Move or click
          </span>
        </div>
      </section>

      {/* Featured Projects Section */}
      <BlueprintSection id="featured-projects" showGrid={true} showCircuit={true} className="py-24 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Selected Work"
              title="Projects built from real problem statements"
              description="Practical applications spanning Retrieval-Augmented Generation, structured machine learning, and multi-source security analysis."
            />
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#55C7FF] hover:text-[#82D6FF] transition-colors shrink-0"
            >
              <span>View all projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((project, idx) => (
              <ProjectCard key={project.slug} project={project} index={idx} />
            ))}
          </div>
        </div>
      </BlueprintSection>

      {/* Featured Scroll-Expand Architecture Showcase */}
      {!reducedMotion && !isMobile && (
        <section className="relative border-t border-white/[0.06] bg-[#08090D]">
          <ScrollExpand
            src={getProjectVisualSvgUri('rag', '#9270FF', '#55C7FF')}
            alt="DocSensei Retrieval-Augmented Generation architecture"
            title="DocSensei · RAG"
            scrollHint="Scroll to expand architecture"
            startWidth={60}
            startHeight={58}
            startRadius={24}
            endRadius={0}
            mediaZoom={1.15}
            scrollDistance={0.35}
            holdDistance={0.05}
            useWindowScroll={true}
            overlayScrim={0.4}
          >
            <div className="max-w-lg space-y-3 bg-[#08090D]/75 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[#55C7FF]">
                Featured System Architecture
              </p>
              <p className="text-sm sm:text-base text-[#F5F3FF]/90">
                Document chunking, ChromaDB vector indexing, and Gemini synthesis orchestrated via LangChain.
              </p>
            </div>
          </ScrollExpand>
        </section>
      )}

      {/* Scroll Velocity Technology Ribbon */}
      <BlueprintSection showCircuit={true} className="py-10 bg-[#0A0C12]">
        <TechShowcase />
      </BlueprintSection>

      {/* Capabilities & Approach Strip */}
      <BlueprintSection id="engineering-focus" showCircuit={true} className="py-20 bg-[#10121A]/40">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
          <SectionHeading
            eyebrow="Engineering Focus"
            title="Learning by shipping end-to-end systems"
            description="Combining computer science fundamentals with modern AI tooling and clean web interfaces."
          />

          <AnimatedContent
            distance={28}
            duration={0.65}
            stagger={0.1}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <GlowBox variant="soft" borderRadius={16} className="h-full" contentClassName="p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#9270FF]/15 border border-[#9270FF]/30 flex items-center justify-center text-[#9270FF]">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#F5F3FF]">
                Applied AI &amp; RAG
              </h3>
              <p className="text-sm text-[#9896A8] leading-relaxed">
                Building document intelligence workflows with LangChain, ChromaDB vector retrieval, and Gemini APIs.
              </p>
            </GlowBox>

            <GlowBox variant="soft" borderRadius={16} className="h-full" contentClassName="p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#55C7FF]/15 border border-[#55C7FF]/30 flex items-center justify-center text-[#55C7FF]">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#F5F3FF]">
                Machine Learning Pipelines
              </h3>
              <p className="text-sm text-[#9896A8] leading-relaxed">
                Structuring data with Pandas and training interpretable Scikit-learn models for real classification tasks.
              </p>
            </GlowBox>

            <GlowBox variant="soft" borderRadius={16} className="h-full" contentClassName="p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-[#818CF8]/15 border border-[#818CF8]/30 flex items-center justify-center text-[#818CF8]">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#F5F3FF]">
                APIs &amp; Web Interfaces
              </h3>
              <p className="text-sm text-[#9896A8] leading-relaxed">
                Connecting Python FastAPI services and Streamlit dashboards with responsive React frontends.
              </p>
            </GlowBox>
          </AnimatedContent>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#171A25] hover:bg-[#1E2230] text-sm font-medium text-[#F5F3FF] border border-white/[0.08] transition-colors"
            >
              <span>About &amp; Education</span>
              <ArrowRight className="w-4 h-4 text-[#9270FF]" />
            </Link>
            <Link
              to="/skills"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-transparent hover:bg-[#10121A] text-sm font-medium text-[#9896A8] hover:text-[#F5F3FF] border border-white/[0.08] transition-colors"
            >
              <span>Explore Technical Skills</span>
            </Link>
          </div>
        </div>
      </BlueprintSection>

      {/* Bottom CTA */}
      <BlueprintSection id="home-cta" showGrid={true} showCircuit={true} className="py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <GlowBox
            variant="featured"
            animated={true}
            borderRadius={24}
            backgroundColor="#10121A"
            contentClassName="p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8"
          >
            <div className="space-y-3 max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#55C7FF]">
                Get in Touch
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3FF]">
                Interested in collaborating or discussing AI &amp; software projects?
              </h2>
              <p className="text-sm sm:text-base text-[#9896A8]">
                Reach out directly by email or explore my repositories on GitHub.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Magnet padding={60} magnetStrength={2.5} maxOffset={10} disabled={isMobile}>
                <ClickSpark
                  sparkColor={['#9270FF', '#55C7FF', '#F5F3FF']}
                  sparkSize={10}
                  sparkRadius={22}
                  sparkCount={8}
                  duration={420}
                >
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#9270FF] hover:bg-[#A285FF] text-[#08090D] font-semibold text-sm transition-colors"
                  >
                    <span>Contact Krishna</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </ClickSpark>
              </Magnet>
            </div>
          </GlowBox>
        </div>
      </BlueprintSection>
    </div>
  );
}

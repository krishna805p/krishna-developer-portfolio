import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Code2, Compass, GraduationCap } from 'lucide-react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import GlowBox from '../components/GlowBox';
import BlueprintSection from '../components/BlueprintSection';
import SectionHeading from '../components/SectionHeading';
import { PROFILE, TIMELINE } from '../data/profile';

const INTERESTS = [
  {
    icon: Compass,
    title: 'Artificial Intelligence',
    description:
      'Designing retrieval-augmented workflows and LLM-backed tools that make complex information easier to query and verify.',
    accent: '#9270FF',
  },
  {
    icon: Code2,
    title: 'Machine Learning',
    description:
      'Working with structured datasets, feature representation, and interpretable models like Decision Trees in Python.',
    accent: '#55C7FF',
  },
  {
    icon: BookOpen,
    title: 'Web Applications & Software',
    description:
      'Connecting backend APIs with clean, responsive user interfaces so machine learning models are usable in practice.',
    accent: '#818CF8',
  },
];

export default function About() {
  return (
    <BlueprintSection showGrid={true} showCircuit={true} className="pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-20">
        {/* Header + Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="About Me"
              title="A Computer Science student who learns by building practical software."
            />
            <div className="space-y-4 text-base text-[#9896A8] leading-relaxed">
              <p>
                I&apos;m <span className="text-[#F5F3FF] font-medium">{PROFILE.name}</span>, a{' '}
                <span className="text-[#F5F3FF]">{PROFILE.degree}</span> student at{' '}
                <span className="text-[#F5F3FF]">{PROFILE.university}</span>.
              </p>
              <p>
                My focus sits at the intersection of artificial intelligence, machine learning, and
                modern software development. Rather than keeping concepts purely theoretical, I
                prefer turning ideas into working applications — whether that means a document Q&amp;A
                assistant powered by RAG, a structured recommendation model, or a multi-source
                security analysis workflow.
              </p>
              <p>
                When starting a new project, I focus on understanding the problem first, picking the
                right tools for the job, and iterating until the end-to-end flow feels reliable and
                easy to use.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#9270FF] hover:bg-[#A285FF] text-[#08090D] font-semibold text-sm transition-colors"
              >
                <span>See My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/skills"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#10121A] hover:bg-[#171A25] text-[#F5F3FF] font-medium text-sm border border-white/[0.1] transition-colors"
              >
                <span>View Technical Stack</span>
              </Link>
            </div>
          </div>

          {/* Education Highlight Card */}
          <div className="lg:col-span-5">
            <GlowBox variant="soft" borderRadius={16} contentClassName="p-6 sm:p-7 space-y-5">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-[#9270FF]/15 border border-[#9270FF]/30 flex items-center justify-center text-[#9270FF]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#55C7FF]">
                    Education
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#F5F3FF]">
                    Lovely Professional University
                  </h3>
                </div>
              </div>

              <div className="space-y-2 border-t border-white/[0.06] pt-4 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#9896A8]">Degree</span>
                  <span className="text-[#F5F3FF] font-medium text-right">
                    B.Tech Computer Science &amp; Engineering
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#9896A8]">Location</span>
                  <span className="text-[#F5F3FF] text-right">India</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#9896A8]">Focus Areas</span>
                  <span className="text-[#F5F3FF] text-right">AI, ML &amp; Full-Stack Dev</span>
                </div>
              </div>
            </GlowBox>
          </div>
        </div>

        {/* Core Interests */}
        <section className="space-y-8">
          <SectionHeading
            eyebrow="Areas of Interest"
            title="What I enjoy exploring and building"
          />
          <AnimatedContent
            distance={30}
            duration={0.65}
            stagger={0.1}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {INTERESTS.map((item) => {
              const Icon = item.icon;
              return (
                <GlowBox
                  key={item.title}
                  variant="soft"
                  borderRadius={16}
                  className="h-full"
                  contentClassName="p-6 space-y-3"
                >
                  <div
                    className="h-10 w-10 rounded-xl flex items-center justify-center border"
                    style={{
                      color: item.accent,
                      backgroundColor: `${item.accent}1A`,
                      borderColor: `${item.accent}40`,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#F5F3FF]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#9896A8] leading-relaxed">{item.description}</p>
                </GlowBox>
              );
            })}
          </AnimatedContent>
        </section>

        {/* Education & Learning Timeline */}
        <section className="space-y-10">
          <SectionHeading
            eyebrow="Timeline"
            title="Academic & technical progression"
            description="A clear look at my current studies and hands-on technical focus."
          />

          <AnimatedContent distance={28} duration={0.65} stagger={0.12} className="relative pl-6 sm:pl-8 space-y-8 border-l border-white/[0.1]">
            {TIMELINE.map((entry) => (
              <div key={entry.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] sm:-left-[37px] top-1.5 h-3 w-3 rounded-full bg-[#9270FF] ring-4 ring-[#08090D]"
                />
                <GlowBox variant="soft" borderRadius={16} contentClassName="p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#55C7FF]">
                      {entry.period}
                    </span>
                    <span className="text-xs text-[#9896A8]">{entry.organization}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#F5F3FF]">
                    {entry.title}
                  </h3>
                  <p className="text-sm text-[#9896A8] leading-relaxed">{entry.description}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#171A25] text-[#F5F3FF]/85 border border-white/[0.06]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </GlowBox>
              </div>
            ))}
          </AnimatedContent>
        </section>
      </div>
    </BlueprintSection>
  );
}

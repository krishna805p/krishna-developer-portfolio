import { useState } from 'react';
import { motion } from 'motion/react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import GlowBox from '../components/GlowBox';
import BlueprintSection from '../components/BlueprintSection';
import SectionHeading from '../components/SectionHeading';
import TechLogoLoop from '../components/TechLogoLoop';
import { SKILL_GROUPS } from '../data/skills';

export default function Skills() {
  const [selectedGroup, setSelectedGroup] = useState('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedGroup);

  return (
    <BlueprintSection showGrid={true} showCircuit={true} className="pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Skills & Stack"
            title="Tools I build with"
            description="Organized by how they fit into my workflow — from core languages and data modeling to frameworks and developer platforms."
          />

          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === 'all'}
              onClick={() => setSelectedGroup('all')}
              className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                selectedGroup === 'all'
                  ? 'text-[#08090D]'
                  : 'text-[#9896A8] hover:text-[#F5F3FF] bg-[#10121A] border border-white/[0.08]'
              }`}
            >
              {selectedGroup === 'all' && (
                <motion.span
                  layoutId="skills-filter-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#55C7FF]"
                />
              )}
              <span className="relative z-10">All</span>
            </button>

            {SKILL_GROUPS.map((group) => {
              const active = selectedGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(group.id)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                    active
                      ? 'text-[#08090D]'
                      : 'text-[#9896A8] hover:text-[#F5F3FF] bg-[#10121A] border border-white/[0.08]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#55C7FF]"
                    />
                  )}
                  <span className="relative z-10">{group.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <TechLogoLoop />

        <AnimatedContent distance={28} duration={0.65} stagger={0.1} className="space-y-8">
          {visibleGroups.map((group) => (
            <GlowBox
              key={group.id}
              variant="soft"
              borderRadius={16}
              contentClassName="p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.06] pb-4">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F3FF]">
                    {group.title}
                  </h2>
                  <p className="text-sm text-[#9896A8] mt-1">{group.subtitle}</p>
                </div>
                <span
                  className="font-mono text-xs px-3 py-1 rounded-full border self-start sm:self-auto"
                  style={{
                    color: group.accent,
                    borderColor: `${group.accent}40`,
                    backgroundColor: `${group.accent}14`,
                  }}
                >
                  {group.items.length} technologies
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group rounded-xl bg-[#171A25]/80 hover:bg-[#171A25] border border-white/[0.06] hover:border-[#9270FF]/40 hover:shadow-[0_0_20px_-10px_rgba(146,112,255,0.4)] p-4 transition-all duration-300 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-semibold text-[#F5F3FF]">
                        {skill.name}
                      </span>
                      <span
                        className="h-2 w-2 rounded-full opacity-75 group-hover:opacity-100 transition-opacity"
                        style={{ backgroundColor: group.accent }}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs text-[#9896A8] leading-relaxed">{skill.note}</p>
                  </div>
                ))}
              </div>
            </GlowBox>
          ))}
        </AnimatedContent>
      </div>
    </BlueprintSection>
  );
}

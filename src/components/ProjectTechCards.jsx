import { Code2, Cpu, Database, Globe, Layers, Server, Shield, Wrench } from 'lucide-react';
import GlowBox from './GlowBox';

function getCategoryIcon(category) {
  const key = category.toLowerCase();
  if (key.includes('language') || key.includes('core')) return Code2;
  if (key.includes('frontend') || key.includes('web') || key.includes('interface')) return Globe;
  if (key.includes('backend') || key.includes('api') || key.includes('server')) return Server;
  if (key.includes('database') || key.includes('storage') || key.includes('persistence')) return Database;
  if (key.includes('ai') || key.includes('machine') || key.includes('vision') || key.includes('detection')) return Cpu;
  if (key.includes('integration') || key.includes('companion')) return Shield;
  if (key.includes('config') || key.includes('tool')) return Wrench;
  return Layers;
}

export default function ProjectTechCards({ techStack = [], accent = '#9270FF' }) {
  return (
    <div className="space-y-8">
      {techStack.map((group) => {
        const Icon = getCategoryIcon(group.category);
        return (
          <div key={group.category} className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border"
                style={{
                  color: accent,
                  backgroundColor: `${accent}16`,
                  borderColor: `${accent}35`,
                }}
              >
                <Icon className="w-4 h-4" />
              </span>
              <h3 className="font-display text-lg font-semibold text-[#F5F3FF]">
                {group.category}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {group.items.map((item) => (
                <GlowBox
                  key={item.name}
                  variant="soft"
                  borderRadius={14}
                  backgroundColor="#10121A"
                  className="h-full"
                  contentClassName="p-5 flex flex-col justify-between gap-3 h-full"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-base font-semibold text-[#F5F3FF]">
                        {item.name}
                      </h4>
                      <span
                        className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border"
                        style={{
                          color: accent,
                          borderColor: `${accent}38`,
                          backgroundColor: `${accent}12`,
                        }}
                      >
                        {item.role}
                      </span>
                    </div>
                    <p className="text-sm text-[#9896A8] leading-relaxed">{item.usage}</p>
                  </div>

                  {item.component && (
                    <div className="pt-2.5 border-t border-white/[0.06] flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="text-[#9896A8]/75">Component</span>
                      <span className="text-[#55C7FF] text-right truncate">{item.component}</span>
                    </div>
                  )}
                </GlowBox>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

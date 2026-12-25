import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import Magnet from '../components/reactbits/Magnet';
import ClickSpark from '../components/reactbits/ClickSpark';
import GlowBox from '../components/GlowBox';
import BlueprintSection from '../components/BlueprintSection';
import SectionHeading from '../components/SectionHeading';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { PROFILE } from '../data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        setCopied(false);
        return;
      }
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <BlueprintSection showGrid={true} showCircuit={true} className="pt-28 pb-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-14">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect and build something meaningful"
          description="Whether you want to discuss AI engineering, software projects, or collaboration opportunities, feel free to reach out directly."
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Primary Email & Phone Card */}
          <GlowBox
            variant="soft"
            borderRadius={16}
            className="md:col-span-7 h-full"
            contentClassName="p-7 sm:p-8 flex flex-col justify-between gap-8 h-full"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#9270FF]/15 border border-[#9270FF]/30 text-[#9270FF]">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#55C7FF]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 block font-display text-base sm:text-2xl font-semibold text-[#F5F3FF] hover:text-[#9270FF] transition-colors break-words"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-5 border-t border-white/[0.06]">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#55C7FF]/15 border border-[#55C7FF]/30 text-[#55C7FF]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#55C7FF]">
                    Phone
                  </p>
                  <a
                    href={PROFILE.phoneHref}
                    className="mt-1 block font-display text-xl sm:text-2xl font-semibold text-[#F5F3FF] hover:text-[#55C7FF] transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <p className="text-sm text-[#9896A8] leading-relaxed">
                Reach out by email or phone for project discussions, technical questions, or
                collaboration opportunities.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Magnet padding={60} magnetStrength={2.5} maxOffset={10}>
                <ClickSpark
                  sparkColor={['#9270FF', '#55C7FF', '#F5F3FF']}
                  sparkSize={10}
                  sparkRadius={22}
                  sparkCount={8}
                  duration={420}
                >
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#9270FF] hover:bg-[#A285FF] text-[#08090D] font-semibold text-sm transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send Email</span>
                  </a>
                </ClickSpark>
              </Magnet>

              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#171A25] hover:bg-[#1E2230] text-[#F5F3FF] font-medium text-sm border border-white/[0.1] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#55C7FF]" />
                <span>Call</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#171A25] hover:bg-[#1E2230] text-[#F5F3FF] font-medium text-sm border border-white/[0.1] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#55C7FF]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#9896A8]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </GlowBox>

          {/* Social Links */}
          <div className="md:col-span-5 space-y-4">
            <GlowBox variant="soft" borderRadius={16}>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-6 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-[#171A25] border border-white/[0.08] flex items-center justify-center text-[#F5F3FF]">
                      <GithubIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-[#F5F3FF]">GitHub</h3>
                      <p className="font-mono text-xs text-[#9896A8]">@krishna805p</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#9896A8] group-hover:text-[#9270FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="mt-4 text-xs text-[#9896A8] leading-relaxed">
                  Explore source code for DocSensei, AI Food Navigator, ThreatLens AI, and Smart
                  Attendance.
                </p>
              </a>
            </GlowBox>

            <GlowBox variant="soft" borderRadius={16} glowColor="199 100 67">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-6 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-[#171A25] border border-white/[0.08] flex items-center justify-center text-[#55C7FF]">
                      <LinkedinIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-[#F5F3FF]">LinkedIn</h3>
                      <p className="font-mono text-xs text-[#9896A8]">Krishna Pathania</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#9896A8] group-hover:text-[#55C7FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="mt-4 text-xs text-[#9896A8] leading-relaxed">
                  Connect with me on LinkedIn for updates on my AI, ML, and software engineering
                  work.
                </p>
              </a>
            </GlowBox>
          </div>
        </div>

        {/* Closing Statement */}
        <GlowBox
          variant="soft"
          borderRadius={16}
          backgroundColor="#10121A"
          contentClassName="p-7 sm:p-9"
        >
          <p className="font-display text-lg sm:text-xl text-[#F5F3FF] leading-relaxed">
            &ldquo;Focused on writing clean code, learning from real-world engineering challenges,
            and building intelligent software that solves practical problems.&rdquo;
          </p>
          <p className="mt-3 font-mono text-xs text-[#9896A8]">
            — {PROFILE.name}, {PROFILE.degree} · {PROFILE.university}
          </p>
        </GlowBox>
      </div>
    </BlueprintSection>
  );
}

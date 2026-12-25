import { Link } from 'react-router-dom';
import { Mail, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PROFILE } from '../data/profile';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] bg-[#08090D]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#10121A] border border-white/10 font-mono text-[11px] font-semibold text-[#9270FF]">
                {PROFILE.shortName}
              </span>
              <span className="font-display font-semibold text-[#F5F3FF]">
                {PROFILE.name}
              </span>
            </div>
            <p className="text-sm text-[#9896A8] max-w-md">
              {PROFILE.degree} · {PROFILE.university}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#9896A8]">
            <Link to="/" className="hover:text-[#F5F3FF] transition-colors">
              Home
            </Link>
            <Link to="/about" className="hover:text-[#F5F3FF] transition-colors">
              About
            </Link>
            <Link to="/projects" className="hover:text-[#F5F3FF] transition-colors">
              Projects
            </Link>
            <Link to="/skills" className="hover:text-[#F5F3FF] transition-colors">
              Skills
            </Link>
            <Link to="/contact" className="hover:text-[#F5F3FF] transition-colors">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email to Krishna Pathania"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#10121A] border border-white/[0.08] text-xs font-medium text-[#9896A8] hover:text-[#F5F3FF] hover:border-[#9270FF]/40 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#55C7FF]" />
              <span>Email</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#10121A] border border-white/[0.08] text-xs font-medium text-[#9896A8] hover:text-[#F5F3FF] hover:border-[#9270FF]/40 transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5 text-[#9270FF]" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#10121A] border border-white/[0.08] text-xs font-medium text-[#9896A8] hover:text-[#F5F3FF] hover:border-[#55C7FF]/40 transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5 text-[#55C7FF]" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#9896A8]/80">
          <p>© {CURRENT_YEAR} {PROFILE.name}. Crafted with React, Tailwind CSS &amp; React Bits.</p>
          <p className="font-mono text-[11px] text-[#9896A8]/70">
            Designed for clarity, performance &amp; intentional motion.
          </p>
        </div>
      </div>
    </footer>
  );
}

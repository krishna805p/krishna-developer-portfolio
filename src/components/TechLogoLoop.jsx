import { LogoLoop } from './reactbits/LogoLoop';

const TECH_LOGOS = [
  {
    node: (
      <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#9896A8] hover:text-[#F5F3FF] transition-colors">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#55C7FF]" fill="currentColor" aria-hidden="true">
          <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.045 1.045 0 110 2.09 1.045 1.045 0 010-2.09z" />
          <path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H9.451s-3.24-.052-3.24 3.148v5.292S5.72 24 12.086 24zm3.206-1.85a1.045 1.045 0 110-2.09 1.045 1.045 0 010 2.09z" />
        </svg>
        <span>Python</span>
      </span>
    ),
    title: 'Python',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#9896A8] hover:text-[#F5F3FF] transition-colors">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#55C7FF]" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
        <span>React</span>
      </span>
    ),
    title: 'React',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#9896A8] hover:text-[#F5F3FF] transition-colors">
        <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-[#9270FF]/20 border border-[#9270FF]/40 font-mono text-[11px] font-bold text-[#F5F3FF]">
          JS
        </span>
        <span>JavaScript</span>
      </span>
    ),
    title: 'JavaScript',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#9896A8] hover:text-[#F5F3FF] transition-colors">
        <span className="inline-flex items-center justify-center w-6 h-6 rounded bg-[#55C7FF]/15 border border-[#55C7FF]/35 font-mono text-[10px] font-bold text-[#55C7FF]">
          C++
        </span>
        <span>C++</span>
      </span>
    ),
    title: 'C++',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#9896A8] hover:text-[#F5F3FF] transition-colors">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#55C7FF]" fill="currentColor" aria-hidden="true">
          <path d="M12 1.5a10.5 10.5 0 100 21 10.5 10.5 0 000-21zm-.6 5.2h4.2l-2.3 4.3h3.2l-6 6.8 1.5-4.7H9.1l2.3-6.4z" />
        </svg>
        <span>FastAPI</span>
      </span>
    ),
    title: 'FastAPI',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#9896A8] hover:text-[#F5F3FF] transition-colors">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#9270FF]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
          <path d="M5 5.5v6c0 1.38 3.13 2.5 7 2.5s7-1.12 7-2.5v-6" />
          <path d="M5 11.5v6c0 1.38 3.13 2.5 7 2.5s7-1.12 7-2.5v-6" />
        </svg>
        <span>MySQL</span>
      </span>
    ),
    title: 'MySQL',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#9896A8] hover:text-[#F5F3FF] transition-colors">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#9270FF]" fill="currentColor" aria-hidden="true">
          <path d="M12 3L2 9l10 6 10-6-10-6zm-7 9.8V17l7 4 7-4v-4.2l-7 4.2-7-4.2z" />
        </svg>
        <span>Streamlit</span>
      </span>
    ),
    title: 'Streamlit',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#9896A8] hover:text-[#F5F3FF] transition-colors">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#F5F3FF]" fill="currentColor" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.01c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 015.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0023.5 12C23.5 5.65 18.35.5 12 .5z" />
        </svg>
        <span>GitHub</span>
      </span>
    ),
    title: 'GitHub',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#9896A8] hover:text-[#F5F3FF] transition-colors">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#55C7FF]" fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12z" />
        </svg>
        <span>Tailwind CSS</span>
      </span>
    ),
    title: 'Tailwind CSS',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#9896A8] hover:text-[#F5F3FF] transition-colors">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#9270FF]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 21L3 5h6l3 5.5L15 5h6l-9 16z" />
        </svg>
        <span>Vite</span>
      </span>
    ),
    title: 'Vite',
  },
  {
    node: (
      <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#9896A8] hover:text-[#F5F3FF] transition-colors">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#55C7FF]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="8" cy="12" r="4" />
          <circle cx="16" cy="12" r="4" />
        </svg>
        <span>Scikit-learn</span>
      </span>
    ),
    title: 'Scikit-learn',
  },
];

export default function TechLogoLoop() {
  return (
    <div className="rounded-2xl bg-[#10121A]/80 border border-white/[0.07] py-5 px-2 overflow-hidden">
      <LogoLoop
        logos={TECH_LOGOS}
        speed={42}
        direction="left"
        logoHeight={26}
        gap={44}
        pauseOnHover={true}
        fadeOut={true}
        fadeOutColor="#10121A"
        scaleOnHover={true}
        ariaLabel="Technologies Krishna Pathania builds with"
      />
    </div>
  );
}

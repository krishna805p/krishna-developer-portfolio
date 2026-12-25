export default function ProjectLogoMark({
  type = 'rag',
  accent = '#9270FF',
  secondary = '#55C7FF',
  className = 'w-full h-full',
}) {
  if (type === 'rag') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <rect x="18" y="14" width="36" height="46" rx="7" fill="#141826" stroke={accent} strokeWidth="2.5" />
        <line x1="27" y1="28" x2="45" y2="28" stroke="#F5F3FF" strokeOpacity="0.7" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="27" y1="36" x2="41" y2="36" stroke="#9896A8" strokeOpacity="0.7" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="27" y1="44" x2="37" y2="44" stroke="#9896A8" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="56" cy="52" r="14" fill="#0B0D14" stroke={secondary} strokeWidth="2.5" />
        <path
          d="M56 44 L58.4 49.6 L64 52 L58.4 54.4 L56 60 L53.6 54.4 L48 52 L53.6 49.6 Z"
          fill={secondary}
        />
      </svg>
    );
  }

  if (type === 'tree') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <path
          d="M40 12 C26.7 12 16 22.5 16 35.5 C16 51.5 40 68 40 68 C40 68 64 51.5 64 35.5 C64 22.5 53.3 12 40 12 Z"
          fill="#121826"
          stroke={accent}
          strokeWidth="2.5"
        />
        <circle cx="40" cy="34" r="11" fill="#0B0D14" stroke={secondary} strokeWidth="2.5" />
        <circle cx="40" cy="34" r="3.5" fill={accent} />
        <path d="M40 20 V23 M40 45 V48 M26 34 H29 M51 34 H54" stroke={secondary} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'security') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <path
          d="M40 12 L62 21 V39 C62 53.5 52.5 63.5 40 68.5 C27.5 63.5 18 53.5 18 39 V21 Z"
          fill="#131628"
          stroke={accent}
          strokeWidth="2.5"
        />
        <circle cx="40" cy="40" r="11.5" fill="#0B0D14" stroke={secondary} strokeWidth="2.5" />
        <circle cx="40" cy="40" r="4" fill={secondary} />
        <path d="M48 48 L55 55" stroke={secondary} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      {/* Scanning corner reticles */}
      <path d="M16 27 V18 H25" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M64 27 V18 H55" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 53 V62 H25" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M64 53 V62 H55" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Geofence & face node */}
      <circle cx="40" cy="36" r="11" fill="#121826" stroke={secondary} strokeWidth="2.5" />
      <circle cx="36" cy="34.5" r="1.6" fill={accent} />
      <circle cx="44" cy="34.5" r="1.6" fill={accent} />
      <path d="M27 56 C30 48 50 48 53 56" stroke={secondary} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="20" y1="40" x2="60" y2="40" stroke={secondary} strokeOpacity="0.65" strokeWidth="1.5" strokeDasharray="3 3" />
    </svg>
  );
}

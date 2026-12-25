export function getProjectVisualSvgUri(type, accent = '#9270FF', secondary = '#55C7FF') {
  let inner = '';

  if (type === 'rag') {
    inner = `
      <rect x="70" y="90" width="130" height="160" rx="14" fill="#171A25" stroke="${accent}" stroke-opacity="0.6" stroke-width="2"/>
      <line x1="92" y1="130" x2="176" y2="130" stroke="#F5F3FF" stroke-opacity="0.6" stroke-width="4" stroke-linecap="round"/>
      <line x1="92" y1="158" x2="158" y2="158" stroke="#9896A8" stroke-opacity="0.55" stroke-width="4" stroke-linecap="round"/>
      <line x1="92" y1="186" x2="168" y2="186" stroke="#9896A8" stroke-opacity="0.55" stroke-width="4" stroke-linecap="round"/>
      <path d="M214 170 H315" stroke="${accent}" stroke-opacity="0.65" stroke-width="2.5" stroke-dasharray="6 6"/>
      <circle cx="265" cy="170" r="6" fill="${accent}"/>
      <rect x="330" y="75" width="160" height="190" rx="18" fill="#121521" stroke="${secondary}" stroke-opacity="0.6" stroke-width="2"/>
      <circle cx="380" cy="125" r="8" fill="${accent}"/>
      <circle cx="440" cy="145" r="6" fill="${secondary}"/>
      <circle cx="390" cy="195" r="7" fill="#F5F3FF" fill-opacity="0.7"/>
      <circle cx="445" cy="215" r="8" fill="${accent}"/>
      <line x1="380" y1="125" x2="440" y2="145" stroke="#F5F3FF" stroke-opacity="0.25" stroke-width="2"/>
      <line x1="380" y1="125" x2="390" y2="195" stroke="#F5F3FF" stroke-opacity="0.25" stroke-width="2"/>
      <line x1="390" y1="195" x2="445" y2="215" stroke="#F5F3FF" stroke-opacity="0.25" stroke-width="2"/>
      <path d="M505 170 H600" stroke="${secondary}" stroke-opacity="0.65" stroke-width="2.5" stroke-dasharray="6 6"/>
      <rect x="615" y="100" width="125" height="140" rx="18" fill="#171A25" stroke="${accent}" stroke-opacity="0.65" stroke-width="2"/>
      <path d="M677 132 L687 160 L715 170 L687 180 L677 208 L667 180 L639 170 L667 160 Z" fill="${accent}"/>
    `;
  } else if (type === 'tree') {
    inner = `
      <path d="M400 88 L250 175" stroke="${accent}" stroke-opacity="0.55" stroke-width="2.5"/>
      <path d="M400 88 L550 175" stroke="${secondary}" stroke-opacity="0.55" stroke-width="2.5"/>
      <path d="M250 175 L170 260" stroke="#9896A8" stroke-opacity="0.45" stroke-width="2.5"/>
      <path d="M250 175 L330 260" stroke="${accent}" stroke-opacity="0.8" stroke-width="2.5"/>
      <path d="M550 175 L470 260" stroke="#9896A8" stroke-opacity="0.45" stroke-width="2.5"/>
      <path d="M550 175 L630 260" stroke="${secondary}" stroke-opacity="0.45" stroke-width="2.5"/>
      <rect x="335" y="46" width="130" height="52" rx="12" fill="#171A25" stroke="${accent}" stroke-width="2"/>
      <rect x="190" y="150" width="120" height="48" rx="12" fill="#121521" stroke="${accent}" stroke-opacity="0.6" stroke-width="2"/>
      <rect x="490" y="150" width="120" height="48" rx="12" fill="#121521" stroke="${secondary}" stroke-opacity="0.6" stroke-width="2"/>
      <circle cx="170" cy="268" r="18" fill="#171A25" stroke="#9896A8" stroke-opacity="0.5" stroke-width="2"/>
      <circle cx="330" cy="268" r="22" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-width="2.5"/>
      <circle cx="330" cy="268" r="8" fill="${accent}"/>
      <circle cx="470" cy="268" r="18" fill="#171A25" stroke="#9896A8" stroke-opacity="0.5" stroke-width="2"/>
      <circle cx="630" cy="268" r="18" fill="#171A25" stroke="${secondary}" stroke-opacity="0.5" stroke-width="2"/>
    `;
  } else if (type === 'security') {
    inner = `
      <rect x="75" y="70" width="155" height="50" rx="10" fill="#171A25" stroke="${accent}" stroke-opacity="0.6" stroke-width="2"/>
      <rect x="75" y="145" width="155" height="50" rx="10" fill="#171A25" stroke="${secondary}" stroke-opacity="0.6" stroke-width="2"/>
      <rect x="75" y="220" width="155" height="50" rx="10" fill="#171A25" stroke="${accent}" stroke-opacity="0.6" stroke-width="2"/>
      <path d="M230 95 L370 170" stroke="${accent}" stroke-opacity="0.55" stroke-width="2.5"/>
      <path d="M230 170 L370 170" stroke="${secondary}" stroke-opacity="0.55" stroke-width="2.5"/>
      <path d="M230 245 L370 170" stroke="${accent}" stroke-opacity="0.55" stroke-width="2.5"/>
      <path d="M440 75 L515 105 V165 C515 212 482 245 440 265 C398 245 365 212 365 165 V105 Z" fill="#121521" stroke="${accent}" stroke-width="2.5"/>
      <circle cx="440" cy="168" r="24" fill="${secondary}" fill-opacity="0.2" stroke="${secondary}" stroke-width="2"/>
      <circle cx="440" cy="168" r="8" fill="${secondary}"/>
      <path d="M525 170 H605" stroke="${secondary}" stroke-opacity="0.65" stroke-width="2.5" stroke-dasharray="6 6"/>
      <rect x="615" y="110" width="120" height="120" rx="16" fill="#171A25" stroke="${secondary}" stroke-opacity="0.6" stroke-width="2"/>
      <polyline points="635,185 655,165 672,180 692,145 712,160" fill="none" stroke="${secondary}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    `;
  } else {
    inner = `
      <rect x="95" y="65" width="210" height="210" rx="22" fill="#121521" stroke="${accent}" stroke-opacity="0.45" stroke-width="2"/>
      <path d="M120 98 V82 H136" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
      <path d="M280 98 V82 H264" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
      <path d="M120 242 V258 H136" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
      <path d="M280 242 V258 H264" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="200" cy="150" r="36" fill="none" stroke="${secondary}" stroke-width="2.5"/>
      <path d="M154 226 C164 196 236 196 246 226" fill="none" stroke="${secondary}" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="115" y1="170" x2="285" y2="170" stroke="${secondary}" stroke-opacity="0.7" stroke-width="2.5" stroke-dasharray="6 6"/>
      <path d="M320 170 H465" stroke="${accent}" stroke-opacity="0.6" stroke-width="2.5" stroke-dasharray="6 6"/>
      <circle cx="392" cy="170" r="7" fill="${secondary}"/>
      <circle cx="590" cy="170" r="105" fill="#121521" stroke="${accent}" stroke-opacity="0.3" stroke-dasharray="8 8" stroke-width="2"/>
      <circle cx="590" cy="170" r="68" fill="${secondary}" fill-opacity="0.09" stroke="${secondary}" stroke-opacity="0.55" stroke-width="2"/>
      <circle cx="590" cy="170" r="30" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="2.5"/>
      <circle cx="590" cy="170" r="9" fill="${secondary}"/>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 340" width="800" height="340"><defs><radialGradient id="g" cx="50%" cy="40%" r="65%"><stop offset="0%" stop-color="${accent}" stop-opacity="0.24"/><stop offset="100%" stop-color="#0B0D14" stop-opacity="1"/></radialGradient></defs><rect width="800" height="340" fill="#0B0D14"/><rect width="800" height="340" fill="url(#g)"/>${inner}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export default function ProjectVisual({ type, accent, secondary }) {
  if (type === 'rag') {
    if (type === 'vision') {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl bg-[#0B0D14] border border-white/[0.06] flex items-center justify-center">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at 30% 45%, ${accent}33, transparent 58%), radial-gradient(circle at 75% 55%, ${secondary}29, transparent 58%)`,
          }}
        />
        <svg
          viewBox="0 0 320 130"
          className="relative w-full h-full max-w-[300px]"
          aria-hidden="true"
        >
          {/* Face scanning frame */}
          <rect x="34" y="24" width="84" height="82" rx="10" fill="#121521" stroke={accent} strokeOpacity="0.35" />
          {/* Corner reticles */}
          <path d="M44 38 V32 H50" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M108 38 V32 H102" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M44 92 V98 H50" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M108 92 V98 H102" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          {/* Face silhouette & landmark dots */}
          <circle cx="76" cy="57" r="14" fill="none" stroke={secondary} strokeOpacity="0.6" strokeWidth="1.5" />
          <path d="M58 88 C62 76 90 76 94 88" fill="none" stroke={secondary} strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="71" cy="55" r="1.8" fill={accent} />
          <circle cx="81" cy="55" r="1.8" fill={accent} />
          <circle cx="76" cy="61" r="1.8" fill={secondary} />
          {/* Horizontal scan beam */}
          <line x1="42" y1="65" x2="110" y2="65" stroke={secondary} strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Link bridge */}
          <path d="M124 65 H182" stroke={accent} strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="153" cy="65" r="3" fill={secondary} />

          {/* Geofence 150m radar */}
          <circle cx="238" cy="65" r="42" fill="#121521" fillOpacity="0.7" stroke={accent} strokeOpacity="0.25" strokeDasharray="4 4" />
          <circle cx="238" cy="65" r="27" fill={secondary} fillOpacity="0.08" stroke={secondary} strokeOpacity="0.45" />
          <circle cx="238" cy="65" r="12" fill={accent} fillOpacity="0.18" stroke={accent} />
          <circle cx="238" cy="65" r="4" fill={secondary} />
          <text
            x="238"
            y="118"
            textAnchor="middle"
            fill="#9896A8"
            fontSize="8"
            fontFamily="monospace"
          >
            150m GEOFENCE
          </text>
        </svg>
      </div>
    );
  }

  return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl bg-[#0B0D14] border border-white/[0.06] flex items-center justify-center">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at 30% 35%, ${accent}33, transparent 60%), radial-gradient(circle at 75% 70%, ${secondary}26, transparent 55%)`,
          }}
        />
        <svg
          viewBox="0 0 320 130"
          className="relative w-full h-full max-w-[300px]"
          aria-hidden="true"
        >
          {/* Document stack */}
          <rect x="24" y="34" width="54" height="62" rx="8" fill="#171A25" stroke={accent} strokeOpacity="0.45" />
          <line x1="34" y1="50" x2="66" y2="50" stroke="#F5F3FF" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
          <line x1="34" y1="60" x2="60" y2="60" stroke="#9896A8" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
          <line x1="34" y1="70" x2="64" y2="70" stroke="#9896A8" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />

          {/* Connecting vector flow */}
          <path d="M84 65 H122" stroke={accent} strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="103" cy="65" r="3" fill={accent} />

          {/* Vector index */}
          <rect x="128" y="28" width="64" height="74" rx="10" fill="#121521" stroke={secondary} strokeOpacity="0.5" />
          <circle cx="148" cy="48" r="4" fill={accent} fillOpacity="0.85" />
          <circle cx="170" cy="54" r="3" fill={secondary} fillOpacity="0.85" />
          <circle cx="152" cy="72" r="3.5" fill="#F5F3FF" fillOpacity="0.6" />
          <circle cx="172" cy="80" r="4" fill={accent} fillOpacity="0.7" />
          <line x1="148" y1="48" x2="170" y2="54" stroke="#F5F3FF" strokeOpacity="0.2" />
          <line x1="148" y1="48" x2="152" y2="72" stroke="#F5F3FF" strokeOpacity="0.2" />
          <line x1="152" y1="72" x2="172" y2="80" stroke="#F5F3FF" strokeOpacity="0.2" />

          {/* Output synthesis */}
          <path d="M198 65 H236" stroke={secondary} strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="4 4" />
          <rect x="242" y="38" width="54" height="54" rx="10" fill="#171A25" stroke={accent} strokeOpacity="0.55" />
          <path
            d="M269 52 L273 61 L282 65 L273 69 L269 78 L265 69 L256 65 L265 61 Z"
            fill={accent}
            fillOpacity="0.85"
          />
        </svg>
      </div>
    );
  }

  if (type === 'tree') {
    if (type === 'vision') {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl bg-[#0B0D14] border border-white/[0.06] flex items-center justify-center">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at 30% 45%, ${accent}33, transparent 58%), radial-gradient(circle at 75% 55%, ${secondary}29, transparent 58%)`,
          }}
        />
        <svg
          viewBox="0 0 320 130"
          className="relative w-full h-full max-w-[300px]"
          aria-hidden="true"
        >
          {/* Face scanning frame */}
          <rect x="34" y="24" width="84" height="82" rx="10" fill="#121521" stroke={accent} strokeOpacity="0.35" />
          {/* Corner reticles */}
          <path d="M44 38 V32 H50" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M108 38 V32 H102" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M44 92 V98 H50" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M108 92 V98 H102" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          {/* Face silhouette & landmark dots */}
          <circle cx="76" cy="57" r="14" fill="none" stroke={secondary} strokeOpacity="0.6" strokeWidth="1.5" />
          <path d="M58 88 C62 76 90 76 94 88" fill="none" stroke={secondary} strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="71" cy="55" r="1.8" fill={accent} />
          <circle cx="81" cy="55" r="1.8" fill={accent} />
          <circle cx="76" cy="61" r="1.8" fill={secondary} />
          {/* Horizontal scan beam */}
          <line x1="42" y1="65" x2="110" y2="65" stroke={secondary} strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Link bridge */}
          <path d="M124 65 H182" stroke={accent} strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="153" cy="65" r="3" fill={secondary} />

          {/* Geofence 150m radar */}
          <circle cx="238" cy="65" r="42" fill="#121521" fillOpacity="0.7" stroke={accent} strokeOpacity="0.25" strokeDasharray="4 4" />
          <circle cx="238" cy="65" r="27" fill={secondary} fillOpacity="0.08" stroke={secondary} strokeOpacity="0.45" />
          <circle cx="238" cy="65" r="12" fill={accent} fillOpacity="0.18" stroke={accent} />
          <circle cx="238" cy="65" r="4" fill={secondary} />
          <text
            x="238"
            y="118"
            textAnchor="middle"
            fill="#9896A8"
            fontSize="8"
            fontFamily="monospace"
          >
            150m GEOFENCE
          </text>
        </svg>
      </div>
    );
  }

  return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl bg-[#0B0D14] border border-white/[0.06] flex items-center justify-center">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at 50% 25%, ${accent}30, transparent 60%), radial-gradient(circle at 25% 80%, ${secondary}22, transparent 55%)`,
          }}
        />
        <svg
          viewBox="0 0 320 130"
          className="relative w-full h-full max-w-[300px]"
          aria-hidden="true"
        >
          {/* Decision tree branches */}
          <path d="M160 32 L100 66" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" />
          <path d="M160 32 L220 66" stroke={secondary} strokeOpacity="0.5" strokeWidth="1.5" />
          <path d="M100 66 L68 100" stroke="#9896A8" strokeOpacity="0.4" strokeWidth="1.5" />
          <path d="M100 66 L132 100" stroke={accent} strokeOpacity="0.7" strokeWidth="1.5" />
          <path d="M220 66 L190 100" stroke="#9896A8" strokeOpacity="0.4" strokeWidth="1.5" />
          <path d="M220 66 L252 100" stroke={secondary} strokeOpacity="0.4" strokeWidth="1.5" />

          {/* Root node */}
          <rect x="134" y="16" width="52" height="22" rx="6" fill="#171A25" stroke={accent} strokeOpacity="0.7" />
          <circle cx="145" cy="27" r="2.5" fill={accent} />
          <line x1="152" y1="27" x2="176" y2="27" stroke="#F5F3FF" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />

          {/* Mid nodes */}
          <rect x="76" y="56" width="48" height="20" rx="6" fill="#121521" stroke={accent} strokeOpacity="0.45" />
          <rect x="196" y="56" width="48" height="20" rx="6" fill="#121521" stroke={secondary} strokeOpacity="0.45" />

          {/* Leaf nodes */}
          <circle cx="68" cy="104" r="8" fill="#171A25" stroke="#9896A8" strokeOpacity="0.4" />
          <circle cx="132" cy="104" r="10" fill={accent} fillOpacity="0.2" stroke={accent} />
          <circle cx="132" cy="104" r="3.5" fill={accent} />
          <circle cx="190" cy="104" r="8" fill="#171A25" stroke="#9896A8" strokeOpacity="0.4" />
          <circle cx="252" cy="104" r="8" fill="#171A25" stroke={secondary} strokeOpacity="0.4" />
        </svg>
      </div>
    );
  }

  if (type === 'vision') {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl bg-[#0B0D14] border border-white/[0.06] flex items-center justify-center">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at 30% 45%, ${accent}33, transparent 58%), radial-gradient(circle at 75% 55%, ${secondary}29, transparent 58%)`,
          }}
        />
        <svg
          viewBox="0 0 320 130"
          className="relative w-full h-full max-w-[300px]"
          aria-hidden="true"
        >
          {/* Face scanning frame */}
          <rect x="34" y="24" width="84" height="82" rx="10" fill="#121521" stroke={accent} strokeOpacity="0.35" />
          {/* Corner reticles */}
          <path d="M44 38 V32 H50" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M108 38 V32 H102" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M44 92 V98 H50" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M108 92 V98 H102" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          {/* Face silhouette & landmark dots */}
          <circle cx="76" cy="57" r="14" fill="none" stroke={secondary} strokeOpacity="0.6" strokeWidth="1.5" />
          <path d="M58 88 C62 76 90 76 94 88" fill="none" stroke={secondary} strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="71" cy="55" r="1.8" fill={accent} />
          <circle cx="81" cy="55" r="1.8" fill={accent} />
          <circle cx="76" cy="61" r="1.8" fill={secondary} />
          {/* Horizontal scan beam */}
          <line x1="42" y1="65" x2="110" y2="65" stroke={secondary} strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Link bridge */}
          <path d="M124 65 H182" stroke={accent} strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="153" cy="65" r="3" fill={secondary} />

          {/* Geofence 150m radar */}
          <circle cx="238" cy="65" r="42" fill="#121521" fillOpacity="0.7" stroke={accent} strokeOpacity="0.25" strokeDasharray="4 4" />
          <circle cx="238" cy="65" r="27" fill={secondary} fillOpacity="0.08" stroke={secondary} strokeOpacity="0.45" />
          <circle cx="238" cy="65" r="12" fill={accent} fillOpacity="0.18" stroke={accent} />
          <circle cx="238" cy="65" r="4" fill={secondary} />
          <text
            x="238"
            y="118"
            textAnchor="middle"
            fill="#9896A8"
            fontSize="8"
            fontFamily="monospace"
          >
            150m GEOFENCE
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-40 w-full overflow-hidden rounded-xl bg-[#0B0D14] border border-white/[0.06] flex items-center justify-center">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at 70% 30%, ${accent}33, transparent 60%), radial-gradient(circle at 20% 75%, ${secondary}22, transparent 55%)`,
        }}
      />
      <svg
        viewBox="0 0 320 130"
        className="relative w-full h-full max-w-[300px]"
        aria-hidden="true"
      >
        {/* Multi-source inputs */}
        <rect x="26" y="24" width="66" height="22" rx="6" fill="#171A25" stroke={accent} strokeOpacity="0.45" />
        <line x1="36" y1="35" x2="78" y2="35" stroke="#F5F3FF" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />

        <rect x="26" y="54" width="66" height="22" rx="6" fill="#171A25" stroke={secondary} strokeOpacity="0.45" />
        <line x1="36" y1="65" x2="72" y2="65" stroke="#F5F3FF" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />

        <rect x="26" y="84" width="66" height="22" rx="6" fill="#171A25" stroke={accent} strokeOpacity="0.45" />
        <line x1="36" y1="95" x2="80" y2="95" stroke="#F5F3FF" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />

        {/* Aggregation lines */}
        <path d="M92 35 L150 65" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" />
        <path d="M92 65 L150 65" stroke={secondary} strokeOpacity="0.5" strokeWidth="1.5" />
        <path d="M92 95 L150 65" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" />

        {/* Shield / API gateway */}
        <path
          d="M178 28 L208 40 V64 C208 82 195 95 178 102 C161 95 148 82 148 64 V40 Z"
          fill="#121521"
          stroke={accent}
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        <circle cx="178" cy="64" r="10" fill={secondary} fillOpacity="0.2" stroke={secondary} />
        <circle cx="178" cy="64" r="3.5" fill={secondary} />

        {/* Output telemetry */}
        <path d="M214 65 H246" stroke={secondary} strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="3 3" />
        <rect x="248" y="43" width="46" height="44" rx="8" fill="#171A25" stroke={secondary} strokeOpacity="0.5" />
        <polyline
          points="256,70 264,62 271,68 279,54 286,60"
          fill="none"
          stroke={secondary}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

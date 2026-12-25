import { useEffect, useState } from 'react';
import BorderGlow from './reactbits/BorderGlow';

const PALETTE = ['#9270FF', '#7055FF', '#55C7FF', '#477BFF'];

const VARIANTS = {
  project: {
    glowIntensity: 0.9,
    glowRadius: 34,
    edgeSensitivity: 24,
    fillOpacity: 0.35,
    coneSpread: 28,
    glowColor: '255 100 72',
  },
  featured: {
    glowIntensity: 0.8,
    glowRadius: 32,
    edgeSensitivity: 26,
    fillOpacity: 0.32,
    coneSpread: 26,
    glowColor: '255 100 72',
  },
  soft: {
    glowIntensity: 0.55,
    glowRadius: 24,
    edgeSensitivity: 30,
    fillOpacity: 0.22,
    coneSpread: 24,
    glowColor: '235 95 70',
  },
};

export default function GlowBox({
  children,
  variant = 'soft',
  animated = false,
  borderRadius = 16,
  backgroundColor = '#10121A',
  glowColor,
  className = '',
  contentClassName = '',
}) {
  const [staticMode, setStaticMode] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const touchQuery = window.matchMedia('(hover: none), (pointer: coarse)');
    const sync = () => setStaticMode(motionQuery.matches || touchQuery.matches);
    sync();
    motionQuery.addEventListener('change', sync);
    touchQuery.addEventListener('change', sync);
    return () => {
      motionQuery.removeEventListener('change', sync);
      touchQuery.removeEventListener('change', sync);
    };
  }, []);

  const preset = VARIANTS[variant] ?? VARIANTS.soft;

  if (staticMode) {
    return (
      <div
        className={`relative border border-[#9270FF]/25 shadow-[0_0_26px_-14px_rgba(146,112,255,0.45),0_0_14px_-10px_rgba(85,199,255,0.28)] ${className}`}
        style={{
          backgroundColor,
          borderRadius: `${borderRadius}px`,
        }}
      >
        <div className={contentClassName}>{children}</div>
      </div>
    );
  }

  return (
    <BorderGlow
      colors={PALETTE}
      backgroundColor={backgroundColor}
      borderRadius={borderRadius}
      glowColor={glowColor ?? preset.glowColor}
      glowRadius={preset.glowRadius}
      glowIntensity={preset.glowIntensity}
      edgeSensitivity={preset.edgeSensitivity}
      coneSpread={preset.coneSpread}
      fillOpacity={preset.fillOpacity}
      animated={animated}
      className={`shadow-[0_0_28px_-16px_rgba(146,112,255,0.35)] ${className}`}
    >
      <div className={contentClassName}>{children}</div>
    </BorderGlow>
  );
}

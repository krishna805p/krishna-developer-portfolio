import { memo } from 'react';

function DataParticle({ d, color = '#55C7FF', dur = '2.2s', begin = '0s', active = true, wip = false }) {
  if (!active || wip) return null;

  return (
    <g pointerEvents="none" aria-hidden="true">
      <circle r="3.5" fill={color} opacity="0.95">
        <animateMotion dur={dur} begin={begin} repeatCount="indefinite" path={d} />
      </circle>
      <circle r="7.5" fill={color} opacity="0.22">
        <animateMotion dur={dur} begin={begin} repeatCount="indefinite" path={d} />
      </circle>
    </g>
  );
}

export default memo(DataParticle);

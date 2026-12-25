import { memo } from 'react';
import { motion } from 'motion/react';
import DataParticle from './DataParticle';

function AnimatedConnector({
  edge,
  index,
  highlighted = false,
  dimmed = false,
  playing = true,
  replayKey = 0,
  reducedMotion = false,
}) {
  const markerId = `arrow-${edge.id}`;
  const opacity = dimmed ? 0.16 : highlighted ? 1 : edge.wip ? 0.52 : 0.72;

  return (
    <g>
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={edge.color} opacity={opacity} />
        </marker>
      </defs>

      {highlighted && (
        <path
          d={edge.d}
          fill="none"
          stroke={edge.color}
          strokeWidth="6"
          strokeOpacity="0.2"
          strokeLinecap="round"
        />
      )}

      {reducedMotion ? (
        <path
          d={edge.d}
          fill="none"
          stroke={edge.color}
          strokeWidth={highlighted ? 2.4 : 1.7}
          strokeOpacity={opacity}
          strokeDasharray={edge.dashed ? '5 5' : undefined}
          markerEnd={`url(#${markerId})`}
        />
      ) : (
        <motion.path
          key={`${edge.id}-${replayKey}`}
          d={edge.d}
          fill="none"
          stroke={edge.color}
          strokeWidth={highlighted ? 2.4 : 1.7}
          strokeOpacity={opacity}
          strokeDasharray={edge.dashed ? '5 5' : undefined}
          strokeLinecap="round"
          markerEnd={`url(#${markerId})`}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 0.65,
            delay: Math.min(index * 0.05, 0.5),
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      )}

      {!reducedMotion && (
        <DataParticle
          key={`p-${edge.id}-${replayKey}`}
          d={edge.d}
          color={edge.color}
          dur={edge.dur || '2.2s'}
          begin={`${(index * 0.18).toFixed(2)}s`}
          active={playing}
          wip={edge.wip}
        />
      )}
    </g>
  );
}

export default memo(AnimatedConnector);

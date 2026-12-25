import { memo } from 'react';
import { motion } from 'motion/react';

function getStatusColor(status) {
  if (status === 'In Progress') return '#55C7FF';
  if (status === 'Planned') return '#C4B5FD';
  return '#34D399';
}

function ArchitectureNode({
  node,
  index,
  selected = false,
  hovered = false,
  dimmed = false,
  replayKey = 0,
  reducedMotion = false,
  onHover,
  onLeave,
  onSelect,
}) {
  const active = selected || hovered;
  const statusColor = getStatusColor(node.status);
  const cx = node.x + node.w / 2;
  const cy = node.y + node.h / 2;

  return (
    <motion.g
      key={`${node.id}-${replayKey}`}
      role="button"
      tabIndex={0}
      aria-label={`${node.title} (${node.status}): ${node.purpose}`}
      aria-pressed={selected}
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={onLeave}
      onFocus={() => onHover(node.id)}
      onBlur={onLeave}
      onClick={() => onSelect(node)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(node);
        }
      }}
      style={{ cursor: 'pointer', outline: 'none' }}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: dimmed ? 0.42 : 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.4) }}
    >
      {active && (
        <rect
          x={node.x - 3}
          y={node.y - 3}
          width={node.w + 6}
          height={node.h + 6}
          rx={15}
          fill={node.color}
          opacity="0.16"
        />
      )}

      <rect
        x={node.x}
        y={node.y}
        width={node.w}
        height={node.h}
        rx={12}
        fill={active ? '#171B2A' : '#10131E'}
        stroke={active ? node.color : 'rgba(255,255,255,0.12)'}
        strokeWidth={active ? 1.8 : 1.1}
        strokeDasharray={node.status === 'Planned' ? '4 3' : undefined}
      />

      <circle
        cx={node.x + node.w - 11}
        cy={node.y + 11}
        r="3.2"
        fill={statusColor}
      />

      <text
        x={cx}
        y={cy - (node.h > 90 ? 8 : 5)}
        textAnchor="middle"
        fill="#F5F3FF"
        fontSize="11.5"
        fontWeight="600"
        fontFamily="Space Grotesk, Inter, sans-serif"
      >
        {node.title}
      </text>

      <text
        x={cx}
        y={cy + (node.h > 90 ? 11 : 12)}
        textAnchor="middle"
        fill="#9896A8"
        fontSize="9.2"
        fontFamily="JetBrains Mono, monospace"
      >
        {node.subtitle}
      </text>
    </motion.g>
  );
}

export default memo(ArchitectureNode);

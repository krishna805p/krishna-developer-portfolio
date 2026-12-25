import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import GlowBox from '../GlowBox';
import WorkflowControls from './WorkflowControls';
import AnimatedConnector from './AnimatedConnector';
import ArchitectureNode from './ArchitectureNode';
import NodeDetailsPanel from './NodeDetailsPanel';
import { ARCHITECTURES } from '../../data/architectures';

export default function ArchitectureCanvas({ slug }) {
  const arch = ARCHITECTURES[slug] || ARCHITECTURES.docsensei;
  const reducedMotion = useReducedMotion();
  const containerRef = useRef(null);

  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [replayKey, setReplayKey] = useState(0);
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);

  useEffect(() => {
    setSelectedNode(null);
    setHoveredId(null);
    setReplayKey((k) => k + 1);
  }, [slug]);

  // Pause particle animations when diagram is scrolled out of view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05, rootMargin: '120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause particle animations when browser tab is hidden
  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const activeNodeId = hoveredId || selectedNode?.id || null;
  const effectivelyPlaying = playing && inView && tabVisible && !reducedMotion;

  const connectedEdgeIds = useMemo(() => {
    if (!activeNodeId) return new Set();
    return new Set(
      arch.edges
        .filter((e) => e.from === activeNodeId || e.to === activeNodeId)
        .map((e) => e.id)
    );
  }, [activeNodeId, arch.edges]);

  const connectedNodeIds = useMemo(() => {
    if (!activeNodeId) return new Set();
    const set = new Set([activeNodeId]);
    arch.edges.forEach((e) => {
      if (e.from === activeNodeId) set.add(e.to);
      if (e.to === activeNodeId) set.add(e.from);
    });
    return set;
  }, [activeNodeId, arch.edges]);

  const handleReplay = useCallback(() => {
    setPlaying(true);
    setReplayKey((k) => k + 1);
  }, []);

  const handleTogglePlay = useCallback(() => {
    setPlaying((p) => !p);
  }, []);

  const handleHover = useCallback((id) => setHoveredId(id), []);
  const handleLeave = useCallback(() => setHoveredId(null), []);
  const handleSelect = useCallback((n) => {
    setSelectedNode((prev) => (prev?.id === n.id ? null : n));
  }, []);
  const handleCloseDetails = useCallback(() => setSelectedNode(null), []);

  return (
    <div ref={containerRef}>
      <GlowBox
        variant="featured"
        borderRadius={16}
        backgroundColor="#0B0D14"
        contentClassName="p-4 sm:p-6 space-y-5"
      >
        <p className="text-sm text-[#9896A8]">{arch.subtitle}</p>

        <WorkflowControls
          playing={playing && !reducedMotion}
          onTogglePlay={handleTogglePlay}
          onReplay={handleReplay}
          legend={arch.legend}
        />

        <div className="w-full overflow-x-auto rounded-xl bg-[#08090D] border border-white/[0.06] [scrollbar-width:thin]">
          <svg
            viewBox={arch.viewBox}
            className="w-full min-w-[720px] h-auto block"
            role="img"
            aria-label={`Interactive system architecture diagram for ${slug}`}
          >
            <defs>
              <pattern
                id={`arch-grid-${slug}`}
                width="28"
                height="28"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 28 0 L 0 0 0 28"
                  fill="none"
                  stroke="rgba(255,255,255,0.035)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            <rect width="100%" height="100%" fill={`url(#arch-grid-${slug})`} />

            {arch.groups.map((g) => (
              <text
                key={g.label}
                x={g.x}
                y={g.y}
                fill={g.color}
                fontSize="10"
                fontWeight="600"
                letterSpacing="1.2"
                fontFamily="JetBrains Mono, monospace"
                opacity="0.9"
              >
                {g.label}
              </text>
            ))}

            {arch.edges.map((edge, idx) => (
              <AnimatedConnector
                key={edge.id}
                edge={edge}
                index={idx}
                highlighted={connectedEdgeIds.has(edge.id)}
                dimmed={Boolean(activeNodeId) && !connectedEdgeIds.has(edge.id)}
                playing={effectivelyPlaying}
                replayKey={replayKey}
                reducedMotion={Boolean(reducedMotion)}
              />
            ))}

            {arch.nodes.map((node, idx) => (
              <ArchitectureNode
                key={node.id}
                node={node}
                index={idx}
                selected={selectedNode?.id === node.id}
                hovered={hoveredId === node.id}
                dimmed={Boolean(activeNodeId) && !connectedNodeIds.has(node.id)}
                replayKey={replayKey}
                reducedMotion={Boolean(reducedMotion)}
                onHover={handleHover}
                onLeave={handleLeave}
                onSelect={handleSelect}
              />
            ))}
          </svg>
        </div>

        <NodeDetailsPanel node={selectedNode} onClose={handleCloseDetails} />
      </GlowBox>
    </div>
  );
}

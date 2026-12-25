import { Pause, Play, RotateCcw } from 'lucide-react';

export default function WorkflowControls({
  playing,
  onTogglePlay,
  onReplay,
  legend = [],
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
      <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-[#9896A8]">
        {legend.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}` }}
              aria-hidden="true"
            />
            <span>{item.label}</span>
          </span>
        ))}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#F5F3FF] bg-[#171A25] hover:bg-[#1F2333] border border-white/[0.1] hover:border-[#9270FF]/50 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#9270FF]" />
          <span>Replay Workflow</span>
        </button>
        <button
          type="button"
          onClick={onTogglePlay}
          aria-pressed={!playing}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#F5F3FF] bg-[#171A25] hover:bg-[#1F2333] border border-white/[0.1] hover:border-[#55C7FF]/50 transition-colors"
        >
          {playing ? (
            <>
              <Pause className="w-3.5 h-3.5 text-[#55C7FF]" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 text-[#55C7FF]" />
              <span>Resume</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

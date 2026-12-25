import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Clock, GitBranch, Sparkles, X } from 'lucide-react';

function StatusBadge({ status }) {
  if (status === 'In Progress') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#55C7FF]/10 text-[#55C7FF] border border-[#55C7FF]/30">
        <Clock className="w-2.5 h-2.5" />
        In Progress
      </span>
    );
  }
  if (status === 'Planned') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#9270FF]/10 text-[#C4B5FD] border border-[#9270FF]/30">
        <Sparkles className="w-2.5 h-2.5" />
        Planned
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
      <CheckCircle2 className="w-2.5 h-2.5" />
      Developed
    </span>
  );
}

export default function NodeDetailsPanel({ node, onClose }) {
  return (
    <AnimatePresence mode="wait">
      {node ? (
        <motion.div
          key={node.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="rounded-xl bg-[#111420] border border-white/[0.1] p-4 sm:p-5 space-y-3"
          aria-live="polite"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-display text-base font-semibold text-[#F5F3FF]">
                  {node.title}
                </h4>
                <StatusBadge status={node.status} />
              </div>
              <p className="font-mono text-[11px] text-[#55C7FF]">{node.tech}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close component details"
              className="p-1.5 rounded-lg text-[#9896A8] hover:text-[#F5F3FF] hover:bg-white/[0.06] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-sm text-[#9896A8] leading-relaxed">{node.purpose}</p>

          {(node.input || node.output) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/[0.06] text-xs">
              <div className="rounded-lg bg-[#0B0D14] border border-white/[0.06] p-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#9896A8]/80 block mb-1">
                  Input
                </span>
                <span className="text-[#F5F3FF]/90">{node.input}</span>
              </div>
              <div className="rounded-lg bg-[#0B0D14] border border-white/[0.06] p-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#9896A8]/80 flex items-center gap-1 mb-1">
                  <ArrowRight className="w-3 h-3 text-[#55C7FF]" />
                  Output
                </span>
                <span className="text-[#F5F3FF]/90">{node.output}</span>
              </div>
            </div>
          )}

          {node.decisionExample && (
            <div className="rounded-lg bg-[#9270FF]/10 border border-[#9270FF]/30 p-3 space-y-1.5">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#C4B5FD]">
                <GitBranch className="w-3 h-3" />
                Illustrative Decision Path
              </div>
              {node.decisionExample.map((line) => (
                <p key={line} className="text-xs text-[#F5F3FF]/90 font-mono">
                  {line}
                </p>
              ))}
            </div>
          )}
        </motion.div>
      ) : (
        <motion.div
          key="empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl bg-[#0B0D14]/80 border border-dashed border-white/[0.1] px-4 py-3 text-xs sm:text-sm text-[#9896A8]"
        >
          Click or tap any architecture node to inspect its role, implementation technology, inputs, and outputs.
        </motion.div>
      )}
    </AnimatePresence>
  );
}

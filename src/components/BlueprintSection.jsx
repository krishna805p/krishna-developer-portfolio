import { motion } from 'motion/react';

export default function BlueprintSection({
  id,
  children,
  className = '',
  showGrid = false,
  showCircuit = false,
}) {
  return (
    <section id={id} className={`relative overflow-hidden ${className}`}>
      {/* Progressive top construction border line */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 inset-x-0 h-px origin-left bg-gradient-to-r from-[#9270FF]/60 via-[#55C7FF]/45 to-transparent pointer-events-none"
      />

      {/* Subtle grid that fades in as section is constructed */}
      {showGrid && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.45 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 bg-editorial-grid"
        />
      )}

      {/* Subtle desktop blueprint circuit trace + violet/cyan nodes */}
      {showCircuit && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="pointer-events-none hidden lg:block absolute inset-x-0 top-0 max-w-6xl mx-auto h-24"
        >
          <span className="absolute left-8 -top-[3px] h-1.5 w-1.5 rounded-full bg-[#9270FF] shadow-[0_0_8px_#9270FF]" />
          <span className="absolute right-12 -top-[3px] h-1.5 w-1.5 rounded-full bg-[#55C7FF] shadow-[0_0_8px_#55C7FF]" />
        </motion.div>
      )}

      <div className="relative z-10">{children}</div>
    </section>
  );
}

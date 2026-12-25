import { motion, useScroll, useSpring } from 'motion/react';

export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-[60] h-[2.5px] bg-transparent pointer-events-none"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left bg-gradient-to-r from-[#9270FF] via-[#7055FF] to-[#55C7FF] shadow-[0_0_12px_rgba(85,199,255,0.85)]"
      />
    </div>
  );
}

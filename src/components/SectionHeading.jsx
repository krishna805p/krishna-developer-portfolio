import ScrollReveal from './reactbits/ScrollReveal';
import AnimatedContent from './reactbits/AnimatedContent';
import DecryptedText from './reactbits/DecryptedText';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const centered = align === 'center';

  return (
    <div className={`${centered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#55C7FF] mb-3 ${
            centered ? 'justify-center' : ''
          }`}
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#9270FF] shadow-[0_0_8px_#9270FF]"
            aria-hidden="true"
          />
          <DecryptedText
            text={eyebrow}
            animateOn="view"
            speed={35}
            maxIterations={7}
            sequential={true}
            scrambleColor="#9270FF"
            className="text-[#55C7FF]"
            encryptedClassName="text-[#9270FF]"
          />
        </div>
      )}
      <div className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F3FF]">
        <ScrollReveal
          mode="enter"
          splitBy="words"
          effect="rise"
          enableBlur={true}
          blurStrength={4}
          baseOpacity={0.12}
          baseRotation={0}
          stagger={0.035}
          duration={0.55}
          highlightColor="#9270FF"
        >
          {title}
        </ScrollReveal>
      </div>
      {description && (
        <AnimatedContent
          distance={14}
          duration={0.5}
          blur={3}
          threshold={0.1}
          ease="power3.out"
        >
          <p className="mt-3 text-base sm:text-lg text-[#9896A8] leading-relaxed">
            {description}
          </p>
        </AnimatedContent>
      )}
    </div>
  );
}

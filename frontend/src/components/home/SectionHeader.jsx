import { GoldRule, RevealBlock } from '../animations/ScrollPrimitives';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = false,
  light = false,
}) {
  return (
    <RevealBlock className={`${centered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}>
      {eyebrow && (
        <p
          className={`text-[11px] uppercase tracking-[0.28em] font-semibold mb-3 ${
            light ? 'text-[#C5A15B]' : 'text-[#A98748]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] ${
          light ? 'text-[#F8F5EF]' : 'text-[#4A1026]'
        }`}
      >
        {title}
      </h2>
      <GoldRule centered={centered} className="w-28 mt-5 mb-5" />
      {subtitle && (
        <p
          className={`text-sm sm:text-base leading-relaxed ${
            light ? 'text-[#E8D7B5]/85' : 'text-[#171514]/75'
          }`}
        >
          {subtitle}
        </p>
      )}
    </RevealBlock>
  );
}

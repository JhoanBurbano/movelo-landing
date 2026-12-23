import type { ReactNode } from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
  align = 'center',
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  align?: 'center' | 'left';
}) {
  return (
    <div className={`mb-12 max-w-2xl md:mb-16 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.14em] ${dark ? 'text-movelo-yellow' : 'text-[#946d00]'}`}>
        {eyebrow}
      </p>
      <h2 className={`font-display text-3xl leading-tight tracking-tight md:text-[2.75rem] ${dark ? 'text-white' : 'text-movelo-blue'}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-slate-600'}`}>{intro}</p>
      )}
    </div>
  );
}

import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  number: string;
  title: string;
  subtitle?: string;
  align?: 'start' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  number,
  title,
  subtitle,
  align = 'start',
}) => {
  const alignClasses = align === 'center' ? 'text-center mx-auto items-center' : 'text-start items-start';

  return (
    <Reveal className={`flex flex-col gap-3 max-w-2xl mb-12 md:mb-14 ${alignClasses}`}>
      <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#168BFF] dark:text-[#55B7FF] tabular-nums">
        {number}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071426] dark:text-white text-balance leading-[1.18]">
        {title}
      </h2>
      {subtitle ? (
        <p className="text-[15px] sm:text-base leading-relaxed text-[#5A6C82] dark:text-[#93A7BE] text-balance">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
};

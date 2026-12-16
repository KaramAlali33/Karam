import React from 'react';
import { motion as Motion } from 'framer-motion';

const SectionHeader = ({ index, eyebrow, title, subtitle, dark = false }) => {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 md:mb-14"
    >
      <div className="flex items-center gap-3 mb-3">
        <span
          className={`text-xs font-medium tracking-[0.18em] uppercase ${
            dark ? 'text-[#BFA990]' : 'text-[#77716B]'
          }`}
        >
          {index} / {eyebrow}
        </span>
        <span className={`h-px w-10 ${dark ? 'bg-[#BFA990]/40' : 'bg-[#DED5CA]'}`} />
      </div>
      <h2
        className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
          dark ? 'text-[#F5F1EB]' : 'text-[#252525]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 max-w-2xl text-base leading-relaxed ${
            dark ? 'text-[#DED5CA]/80' : 'text-[#77716B]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Motion.div>
  );
};

export default SectionHeader;

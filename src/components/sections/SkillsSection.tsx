import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES, type SkillItem } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import { GlassCard } from '../GlassCard';

function BrandGlowChip({ skill }: { skill: SkillItem }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative inline-flex"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rounded-[16px] blur-md transition-opacity duration-300"
        style={{
          background: skill.brandColor,
          opacity: hovered ? 0.45 : 0,
        }}
      />

      <span
        dir="ltr"
        className="relative z-10 inline-flex items-center gap-2 rounded-[14px] border px-3.5 py-2 font-mono text-xs font-medium backdrop-blur-xl transition-all duration-300"
        style={{
          borderColor: hovered ? `${skill.brandColor}cc` : 'var(--glass-border)',
          background: hovered ? 'var(--glass-bg-hover)' : 'var(--glass-bg-subtle)',
          color: 'var(--text-primary)',
          transform: hovered ? 'translateY(-2px)' : 'translateY(0px)',
        }}
      >
        <span
          className="h-2 w-2 rounded-full transition-shadow duration-300"
          style={{
            backgroundColor: skill.brandColor,
            boxShadow: hovered ? `0 0 12px ${skill.brandColor}` : 'none',
          }}
        />
        <span>{skill.name}</span>
      </span>
    </div>
  );
}

export function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="py-18 sm:py-24 scroll-mt-12 text-start">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55 }}
        className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
      >
        <div className="space-y-2">
          <span
            className="font-mono text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: 'var(--accent)' }}
          >
            {t.skills.kicker}
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.skills.title}
          </h2>
        </div>
        <p
          className="max-w-md text-sm leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t.skills.subtitle}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {SKILL_CATEGORIES.map((category, idx) => (
          <motion.div
            key={category.key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
          >
            <GlassCard className="h-full p-5 sm:p-6">
              <div
                className="mb-5 flex items-center justify-between border-b pb-3.5"
                style={{ borderColor: 'var(--glass-border)' }}
              >
                <h3
                  className="text-base sm:text-lg font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {t.skills.categories[category.key]}
                </h3>
                <span
                  dir="ltr"
                  className="font-mono text-[10px] tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {category.tag}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <BrandGlowChip key={skill.name} skill={skill} />
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

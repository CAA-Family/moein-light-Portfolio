import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Lock } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import { useWindowManager } from '../../context/WindowManagerContext';
import { GlassCard } from '../GlassCard';
import { GitHubIcon } from '../SocialIcons';
import { ProjectPreview } from './ProjectPreview';

export function ProjectsSection() {
  const { openProjectWindow } = useWindowManager();
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-18 sm:py-24 scroll-mt-12 text-start">
      {/* Section Header */}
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
            {t.projects.kicker}
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.projects.title}
          </h2>
        </div>
        <p
          className="max-w-md text-sm leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t.projects.subtitle}
        </p>
      </motion.div>

      {/* Balanced Staggered Asymmetric Bento Grid (7+5 / 5+7 / 12) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {PROJECTS.map((project, idx) => {
          const localized = t.projects.items[project.id];
          const isFullWidth = project.bentoClass.includes('lg:col-span-12');
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.07 }}
              className={project.bentoClass}
            >
              <GlassCard className="h-full p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-0.5">
                <div
                  className={
                    isFullWidth
                      ? 'flex flex-col lg:grid lg:grid-cols-12 lg:items-stretch gap-5 lg:gap-6 h-full'
                      : 'flex flex-col justify-between gap-5 h-full'
                  }
                >
                  <div className={isFullWidth ? 'lg:col-span-5 flex' : undefined}>
                    <ProjectPreview
                      variant={project.previewVariant}
                      fullHeight={isFullWidth}
                    />
                  </div>

                  <div
                    className={
                      isFullWidth
                        ? 'lg:col-span-7 flex flex-col justify-between gap-5'
                        : 'flex flex-1 flex-col justify-between gap-5'
                    }
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                          {localized.tagline}
                        </span>
                        <span
                          className="shrink-0 rounded-full border px-2.5 py-0.5"
                          style={{
                            background: 'var(--glass-bg-subtle)',
                            borderColor: 'var(--glass-border)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {project.year}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className="text-xl sm:text-2xl font-bold tracking-tight"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {project.name}
                        </h3>
                        <span
                          className="rounded-md border px-2 py-0.5 font-mono text-[10px]"
                          style={{
                            background: 'var(--glass-bg-subtle)',
                            borderColor: 'var(--glass-border)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          {localized.status}
                        </span>
                      </div>

                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {localized.summary}
                      </p>

                      {/* Tech Stack Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tech.map((tag) => (
                          <span
                            key={tag}
                            dir="ltr"
                            className="rounded-lg border px-2.5 py-1 font-mono text-[11px]"
                            style={{
                              background: 'var(--glass-bg-subtle)',
                              borderColor: 'var(--glass-border)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Row */}
                    <div
                      className="flex flex-wrap items-center justify-between gap-2.5 border-t pt-4"
                      style={{ borderColor: 'var(--glass-border)' }}
                    >
                      <div className="flex items-center gap-2">
                        <a
                          href={project.demoUrl}
                          target={project.demoUrl.startsWith('#') ? undefined : '_blank'}
                          rel={project.demoUrl.startsWith('#') ? undefined : 'noreferrer'}
                          className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-transform hover:-translate-y-0.5"
                          style={{
                            background: 'var(--glass-bg-subtle)',
                            borderColor: 'var(--glass-border)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          <span>{t.projects.demoBtn}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        {project.isOpenSource && project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-transform hover:-translate-y-0.5"
                            style={{
                              background: 'var(--glass-bg-subtle)',
                              borderColor: 'var(--glass-border)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            <span>{t.projects.githubBtn}</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openProjectWindow(project.id, project.name, 'source')}
                            className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-transform hover:-translate-y-0.5"
                            style={{
                              background: 'var(--glass-bg-subtle)',
                              borderColor: 'var(--glass-border)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            <Lock className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                            <span>{t.projects.sourceBtn}</span>
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => openProjectWindow(project.id, project.name, 'overview')}
                        className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg"
                        style={{
                          background: 'rgba(var(--accent-rgb), 0.24)',
                          borderColor: 'var(--glass-border-strong)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <Layers className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                        <span>{t.projects.detailsBtn}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

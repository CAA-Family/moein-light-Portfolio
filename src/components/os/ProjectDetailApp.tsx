import { ArrowUpRight, CheckCircle2, Cpu, Layers, Lightbulb, ShieldAlert } from 'lucide-react';
import { PROJECTS, type ProjectId } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import { GitHubIcon } from '../SocialIcons';

interface ProjectDetailAppProps {
  projectId: ProjectId;
}

export function ProjectDetailApp({ projectId }: ProjectDetailAppProps) {
  const { t } = useLanguage();
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return null;

  const localized = t.projects.items[project.id];

  return (
    <div className="p-5 sm:p-7 space-y-6 text-start">
      {/* Header */}
      <div
        className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b pb-5"
        style={{ borderColor: 'var(--glass-border)' }}
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span
              className="rounded-full border px-2.5 py-0.5 font-medium"
              style={{
                background: 'rgba(var(--accent-rgb), 0.2)',
                borderColor: 'var(--glass-border-strong)',
                color: 'var(--accent)',
              }}
            >
              {localized.category}
            </span>
            <span style={{ color: 'var(--text-muted)' }}>{project.year}</span>
            <span style={{ color: 'var(--text-muted)' }}>•</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {localized.status}
            </span>
          </div>
          <h3
            className="text-xl sm:text-2xl font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {project.name}
          </h3>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {localized.tagline}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={project.demoUrl}
            target={project.demoUrl.startsWith('#') ? undefined : '_blank'}
            rel={project.demoUrl.startsWith('#') ? undefined : 'noreferrer'}
            className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5"
            style={{
              background: 'var(--glass-bg-hover)',
              borderColor: 'var(--glass-border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            {t.projects.liveDemoBtn}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-transform hover:-translate-y-0.5"
            style={{
              background: 'var(--glass-bg-subtle)',
              borderColor: 'var(--glass-border)',
              color: 'var(--text-primary)',
            }}
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            {t.projects.codeBtn}
          </a>
        </div>
      </div>

      {/* Problem & Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className="rounded-[18px] border p-4 space-y-2"
          style={{
            background: 'var(--glass-bg-subtle)',
            borderColor: 'var(--glass-border)',
          }}
        >
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-rose-400">
            <ShieldAlert className="h-4 w-4" />
            {t.projects.problemLabel}
          </div>
          <p
            className="text-xs sm:text-[13px] leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {localized.problem}
          </p>
        </div>

        <div
          className="rounded-[18px] border p-4 space-y-2"
          style={{
            background: 'var(--glass-bg-subtle)',
            borderColor: 'var(--glass-border)',
          }}
        >
          <div
            className="flex items-center gap-2 font-mono text-xs font-semibold"
            style={{ color: 'var(--accent)' }}
          >
            <Lightbulb className="h-4 w-4" />
            {t.projects.solutionLabel}
          </div>
          <p
            className="text-xs sm:text-[13px] leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {localized.solution}
          </p>
        </div>
      </div>

      {/* System Architecture */}
      <div className="space-y-3.5">
        <div
          className="flex items-center gap-2 font-mono text-xs font-semibold"
          style={{ color: 'var(--text-primary)' }}
        >
          <Layers className="h-4 w-4" style={{ color: 'var(--accent)' }} />
          {t.projects.architectureLabel}
        </div>
        <p
          className="text-xs sm:text-[13px] leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {localized.architectureSummary}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {localized.architectureSteps.map((node) => (
            <div
              key={node.step}
              className="rounded-[16px] border p-3.5"
              style={{
                background: 'var(--glass-bg-subtle)',
                borderColor: 'var(--glass-border)',
              }}
            >
              <div className="mb-1.5 flex items-center gap-2">
                <span
                  className="rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold"
                  style={{
                    background: 'rgba(var(--accent-rgb), 0.22)',
                    color: 'var(--accent)',
                  }}
                >
                  {node.step}
                </span>
                <h4
                  className="text-xs font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {node.title}
                </h4>
              </div>
              <p
                className="text-[12px] leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {node.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Highlights & Stack */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        <div
          className="rounded-[18px] border p-4 space-y-2.5"
          style={{
            background: 'var(--glass-bg-subtle)',
            borderColor: 'var(--glass-border)',
          }}
        >
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            {t.projects.outcomesLabel}
          </div>
          <ul className="space-y-2">
            {localized.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: 'var(--accent)' }}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="rounded-[18px] border p-4 space-y-2.5"
          style={{
            background: 'var(--glass-bg-subtle)',
            borderColor: 'var(--glass-border)',
          }}
        >
          <div
            className="flex items-center gap-2 font-mono text-xs font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            <Cpu className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            {t.projects.stackLabel}
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tag) => (
              <span
                key={tag}
                dir="ltr"
                className="rounded-xl border px-2.5 py-1 font-mono text-[11px]"
                style={{
                  background: 'var(--glass-bg)',
                  borderColor: 'var(--glass-border)',
                  color: 'var(--text-primary)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

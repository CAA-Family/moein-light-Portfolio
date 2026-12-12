import {
  AudioWaveform,
  Bot,
  Calendar,
  CheckCircle2,
  Cpu,
  Eye,
  Globe,
  Languages,
  MousePointer2,
  Palette,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import type { ProjectId } from '../../data/portfolioData';

interface ProjectPreviewProps {
  variant: ProjectId;
}

export function ProjectPreview({ variant }: ProjectPreviewProps) {
  if (variant === 'mr-manager') {
    return (
      <div
        className="relative h-48 sm:h-52 w-full overflow-hidden rounded-[16px] border p-4 backdrop-blur-xl"
        style={{
          background: 'var(--preview-bg)',
          borderColor: 'var(--glass-border)',
        }}
      >
        <div
          className="pointer-events-none absolute -end-10 -top-10 h-44 w-44 rounded-full blur-3xl opacity-55 transition-colors duration-700"
          style={{ background: 'var(--orb-1)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-10 start-10 h-36 w-36 rounded-full blur-3xl opacity-45 transition-colors duration-700"
          style={{ background: 'var(--orb-2)' }}
        />

        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/90" />
            </div>
            <span className="rounded-full border border-emerald-400/40 bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
              PIPELINE · LIVE
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-2">
            {[
              { icon: Globe, title: 'Scrapers', meta: '42 feeds', tint: 'var(--accent)' },
              { icon: Sparkles, title: 'LLM Rewrite', meta: 'Brand v2.4', tint: 'var(--accent-2)' },
              { icon: Calendar, title: 'Scheduled', meta: '14 queued', tint: 'var(--accent-3)' },
            ].map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.title}
                  className="rounded-xl border p-2.5 backdrop-blur-md"
                  style={{
                    background: 'var(--glass-bg)',
                    borderColor: 'var(--glass-border)',
                  }}
                >
                  <Icon className="mb-1.5 h-3.5 w-3.5" style={{ color: node.tint }} />
                  <p
                    className="font-mono text-[10px] font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {node.title}
                  </p>
                  <p className="font-mono text-[9px]" style={{ color: 'var(--text-muted)' }}>
                    {node.meta}
                  </p>
                </div>
              );
            })}
          </div>

          <div
            className="flex items-center justify-between rounded-xl border px-3 py-2"
            style={{
              background: 'var(--glass-bg-subtle)',
              borderColor: 'var(--glass-border)',
            }}
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span
                className="font-mono text-[10px] font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                Admin Queue · 1-Tap Approve
              </span>
            </div>
            <span className="font-mono text-[10px] font-semibold" style={{ color: 'var(--accent)' }}>
              +3.4x reach
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'light-assistent') {
    return (
      <div
        className="relative h-48 sm:h-52 w-full overflow-hidden rounded-[16px] border p-4 backdrop-blur-xl"
        style={{
          background: 'var(--preview-bg)',
          borderColor: 'var(--glass-border)',
        }}
      >
        <div
          className="pointer-events-none absolute -start-8 -top-8 h-40 w-40 rounded-full blur-3xl opacity-55 transition-colors duration-700"
          style={{ background: 'var(--orb-2)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-8 -end-6 h-36 w-36 rounded-full blur-3xl opacity-50 transition-colors duration-700"
          style={{ background: 'var(--orb-3)' }}
        />

        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span
              className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              <Zap className="h-3 w-3" style={{ color: 'var(--accent)' }} />
              SERVERLESS EDGE
            </span>
            <span className="font-mono text-[10px] font-semibold text-emerald-400">99.95% SLA</span>
          </div>

          <div className="space-y-1.5 my-1">
            {[
              { label: 'Primary · Gemini 2.5', status: '240ms', active: true },
              { label: 'Fallback · OpenAI GPT', status: 'standby', active: false },
              { label: 'Fast · Groq LPU', status: 'standby', active: false },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-xl border px-3 py-1.5 font-mono text-[10px]"
                style={{
                  background: row.active ? 'var(--glass-bg-hover)' : 'var(--glass-bg-subtle)',
                  borderColor: row.active ? 'var(--glass-border-strong)' : 'var(--glass-border)',
                  color: row.active ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      row.active ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-slate-400/50'
                    }`}
                  />
                  {row.label}
                </span>
                <span style={{ color: row.active ? 'var(--accent)' : 'var(--text-muted)' }}>
                  {row.status}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 font-mono text-[10px]">
            <span
              className="inline-flex items-center gap-1 rounded-lg border px-2 py-1"
              style={{
                background: 'var(--glass-bg-subtle)',
                borderColor: 'var(--glass-border)',
                color: 'var(--text-primary)',
              }}
            >
              <ShieldCheck className="h-3 w-3" style={{ color: 'var(--accent)' }} /> Mod
            </span>
            <span
              className="rounded-lg border px-2 py-1"
              style={{
                background: 'var(--glass-bg-subtle)',
                borderColor: 'var(--glass-border)',
                color: 'var(--text-secondary)',
              }}
            >
              Memory
            </span>
            <span
              className="rounded-lg border px-2 py-1"
              style={{
                background: 'var(--glass-bg-subtle)',
                borderColor: 'var(--glass-border)',
                color: 'var(--text-secondary)',
              }}
            >
              Translate
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'lumivox') {
    return (
      <div
        className="relative h-48 sm:h-52 w-full overflow-hidden rounded-[16px] border p-4 backdrop-blur-xl"
        style={{
          background: 'var(--preview-bg)',
          borderColor: 'var(--glass-border)',
        }}
      >
        <div
          className="pointer-events-none absolute -top-10 start-1/4 h-44 w-44 rounded-full blur-3xl opacity-55 transition-colors duration-700"
          style={{ background: 'var(--orb-1)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-10 end-4 h-44 w-44 rounded-full blur-3xl opacity-50 transition-colors duration-700"
          style={{ background: 'var(--orb-2)' }}
        />

        <div className="relative z-10 flex h-full flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <div
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold"
              style={{
                background: 'var(--glass-bg)',
                borderColor: 'var(--glass-border)',
                color: 'var(--text-primary)',
              }}
            >
              <Bot className="h-3 w-3" style={{ color: 'var(--accent)' }} />
              TWO-STAGE MULTIMODAL
            </div>
            <span className="font-mono text-[9px]" style={{ color: 'var(--text-muted)' }}>
              VOICE + VISION
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div
              className="rounded-xl border p-2.5"
              style={{
                background: 'var(--glass-bg)',
                borderColor: 'var(--glass-border)',
              }}
            >
              <div
                className="mb-1.5 flex items-center gap-1 font-mono text-[9px] font-semibold"
                style={{ color: 'var(--accent)' }}
              >
                <AudioWaveform className="h-3 w-3" />
                NEURAL TTS
              </div>
              <div className="flex h-7 items-end gap-1">
                {[38, 72, 96, 54, 84, 100, 62, 46, 78, 40].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className="flex-1 rounded-full bg-gradient-to-t from-[var(--accent)]/40 to-[var(--accent)]"
                  />
                ))}
              </div>
            </div>

            <div
              className="rounded-xl border p-2.5 flex flex-col justify-between"
              style={{
                background: 'var(--glass-bg)',
                borderColor: 'var(--glass-border)',
              }}
            >
              <div
                className="flex items-center gap-1 font-mono text-[9px] font-semibold"
                style={{ color: 'var(--accent-2)' }}
              >
                <Cpu className="h-3 w-3" />
                MEMORY + VISION
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[9px]" style={{ color: 'var(--text-secondary)' }}>
                <Eye className="h-3 w-3 text-emerald-400 shrink-0" />
                <span>12.4k vector nodes</span>
              </div>
            </div>
          </div>

          <div
            className="flex items-center justify-between border-t pt-2 font-mono text-[9px]"
            style={{
              borderColor: 'var(--glass-border)',
              color: 'var(--text-muted)',
            }}
          >
            <span>Stage 1: Router &amp; Recall</span>
            <span>→</span>
            <span>Stage 2: Voice Stream</span>
          </div>
        </div>
      </div>
    );
  }

  // LightOS Portfolio 4th Project Preview
  return (
    <div
      className="relative h-48 sm:h-52 w-full overflow-hidden rounded-[16px] border p-4 backdrop-blur-xl"
      style={{
        background: 'var(--preview-bg)',
        borderColor: 'var(--glass-border)',
      }}
    >
      <div
        className="pointer-events-none absolute -top-10 start-8 h-44 w-44 rounded-full blur-3xl opacity-60 transition-colors duration-700"
        style={{ background: 'var(--orb-1)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-10 end-8 h-44 w-44 rounded-full blur-3xl opacity-55 transition-colors duration-700"
        style={{ background: 'var(--orb-3)' }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
            <span
              className="ms-1.5 font-mono text-[10px] font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              LIGHT·OS v2.6
            </span>
          </div>
          <span
            className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9px] font-semibold"
            style={{
              background: 'var(--glass-bg)',
              borderColor: 'var(--glass-border)',
              color: 'var(--accent)',
            }}
          >
            <Languages className="h-2.5 w-2.5" />
            12 LANGS · RTL
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-2">
          <div
            className="rounded-xl border p-2.5"
            style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}
          >
            <MousePointer2 className="mb-1.5 h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <p className="font-mono text-[10px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              Elastic
            </p>
            <p className="font-mono text-[9px]" style={{ color: 'var(--text-muted)' }}>
              60fps diff
            </p>
          </div>
          <div
            className="rounded-xl border p-2.5"
            style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}
          >
            <Terminal className="mb-1.5 h-3.5 w-3.5" style={{ color: 'var(--accent-2)' }} />
            <p className="font-mono text-[10px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              Glass OS
            </p>
            <p className="font-mono text-[9px]" style={{ color: 'var(--text-muted)' }}>
              Draggable
            </p>
          </div>
          <div
            className="rounded-xl border p-2.5"
            style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}
          >
            <Palette className="mb-1.5 h-3.5 w-3.5" style={{ color: 'var(--accent-3)' }} />
            <p className="font-mono text-[10px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              3 Themes
            </p>
            <p className="font-mono text-[9px]" style={{ color: 'var(--text-muted)' }}>
              Live mesh
            </p>
          </div>
        </div>

        {/* Mini Dock Bar Visual */}
        <div className="flex items-center justify-center">
          <div
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1"
            style={{
              background: 'var(--glass-bg-hover)',
              borderColor: 'var(--glass-border-strong)',
            }}
          >
            <span className="h-2.5 w-2.5 rounded-md bg-sky-400" />
            <span className="h-2.5 w-2.5 rounded-md bg-indigo-500" />
            <span className="h-2.5 w-2.5 rounded-md bg-fuchsia-500" />
            <span className="h-2.5 w-2.5 rounded-md bg-orange-400" />
            <span className="h-2.5 w-2.5 rounded-md bg-emerald-400" />
            <span className="h-2.5 w-2.5 rounded-md bg-pink-500" />
          </div>
        </div>
      </div>
    </div>
  );
}

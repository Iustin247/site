import { useCallback, useEffect, useMemo, useState, type MouseEvent } from 'react'
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Command,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  X,
} from 'lucide-react'
import { profile } from './data/profile'
import { CommandPalette } from './components/CommandPalette'
import { Starfield } from './components/Starfield'
import { MiniTerminal } from './components/MiniTerminal'

export function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [scrollPct, setScrollPct] = useState(0)
  const [toast, setToast] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const copyEmail = useCallback(() => {
    navigator.clipboard?.writeText(profile.links.email).catch(() => {})
    setCopied(true)
    setToast(`Copied ${profile.links.email}`)
    window.setTimeout(() => setCopied(false), 1800)
  }, [])

  const handleCardMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  const visibleProjects = useMemo(() => {
    if (!activeTag) return profile.projects
    const q = activeTag.toLowerCase()
    return profile.projects.filter(
      (p) =>
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.summary.toLowerCase().includes(q),
    )
  }, [activeTag])

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      } else if (!isTyping && e.key === '/' && !paletteOpen) {
        e.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [paletteOpen])

  const toggleTag = (tag: string) => {
    setActiveTag((prev) => (prev === tag ? null : tag))
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#030408] text-[#edf2f7]">
      {/* Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-40 h-[2px] bg-[#6ee7cf]/80 transition-[width] duration-75"
        style={{ width: `${scrollPct}%` }}
      />

      <Starfield />

      <div className="cosmic-backdrop relative z-10">
        <div className="mx-auto max-w-[780px] px-6 pb-24 pt-8 sm:pt-12">
          {/* Top Navigation Bar */}
          <nav
            aria-label="Primary"
            className="mb-14 flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-4"
          >
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-2 font-mono text-sm font-medium tracking-tight text-slate-100 transition-colors hover:text-[#6ee7cf]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 text-[#6ee7cf]"
                  fill="currentColor"
                >
                  <path d="M12 2c.9 5.2 4.8 9.1 10 10-5.2.9-9.1 4.8-10 10-.9-5.2-4.8-9.1-10-10 5.2-.9 9.1-4.8 10-10Z" />
                </svg>
                <span>{profile.domain}</span>
              </a>

              <span className="inline-flex items-center gap-2 rounded-full border border-[#6ee7cf]/25 bg-[#6ee7cf]/8 px-2.5 py-0.5 font-mono text-[11px] text-[#99f6e4]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6ee7cf] opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#6ee7cf]" />
                </span>
                {profile.status}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#0a0e16]/80 px-2.5 py-1 font-mono text-xs text-slate-400 transition-colors hover:border-[#6ee7cf]/35 hover:text-slate-100"
              aria-label="Open command palette"
            >
              <Command className="h-3.5 w-3.5" />
              <span>K</span>
              <span className="text-slate-600">/</span>
            </button>
          </nav>

          {/* Hero */}
          <header className="hero-reveal mb-20">
            <h1 className="font-serif text-5xl font-normal leading-[1.02] tracking-[-0.02em] text-slate-50 sm:text-6xl">
              {profile.firstName}{' '}
              <span className="italic text-[#6ee7cf]">{profile.lastName}</span>
            </h1>

            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-slate-400 sm:text-[17px]">
              {profile.headline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={profile.links.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#6ee7cf]/40 bg-[#6ee7cf]/12 px-4 py-2 text-sm font-medium text-[#ccfbf1] transition-colors hover:border-[#6ee7cf]/70 hover:bg-[#6ee7cf]/20"
              >
                <FileText className="h-4 w-4 text-[#6ee7cf]" />
                <span>Download CV</span>
              </a>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0a0e16]/80 px-3.5 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <Github className="h-4 w-4 text-slate-400" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
              </a>

              {profile.links.linkedin && (
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0a0e16]/80 px-3.5 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-slate-400" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
                </a>
              )}

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0a0e16]/80 px-3.5 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#6ee7cf]" />
                ) : (
                  <Mail className="h-4 w-4 text-slate-400" />
                )}
                <span className="font-mono text-xs">{profile.links.email}</span>
                <Copy className="h-3.5 w-3.5 text-slate-500" />
              </button>
            </div>

            <MiniTerminal onCopyEmail={copyEmail} />
          </header>

          <main className="space-y-20">
            {/* About */}
            <section id="about" className="scroll-mt-10">
              <div className="mb-5 flex items-baseline justify-between border-b border-white/8 pb-2.5">
                <h2 className="font-serif text-2xl font-normal tracking-[-0.01em] text-slate-100">
                  About
                </h2>
                <span className="font-mono text-[11px] text-slate-500">
                  {profile.location}
                </span>
              </div>
              <div className="max-w-[68ch] space-y-3.5 text-[15px] leading-relaxed text-slate-300">
                {profile.about.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </section>

            {/* Featured Projects */}
            <section id="projects" className="scroll-mt-10">
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/8 pb-2.5">
                <h2 className="font-serif text-2xl font-normal tracking-[-0.01em] text-slate-100">
                  Selected Work
                </h2>
                {activeTag ? (
                  <button
                    type="button"
                    onClick={() => setActiveTag(null)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#6ee7cf]/35 bg-[#6ee7cf]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#99f6e4] transition-colors hover:bg-[#6ee7cf]/20"
                  >
                    <span>Filter: {activeTag}</span>
                    <X className="h-3 w-3" />
                  </button>
                ) : (
                  <span className="font-mono text-[11px] text-slate-500">
                    click any tag to filter
                  </span>
                )}
              </div>

              <div className="grid gap-4">
                {visibleProjects.map((project) => {
                  const isOpen = expandedId === project.id
                  return (
                    <article
                      key={project.id}
                      onMouseMove={handleCardMove}
                      className="project-card rounded-xl p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-base font-medium tracking-[-0.01em] text-slate-50">
                          {project.title}
                        </h3>
                        <span className="font-mono text-xs tabular-nums text-slate-500">
                          {project.period}
                        </span>
                      </div>

                      <p className="mt-2.5 max-w-[68ch] text-sm leading-relaxed text-slate-400">
                        {project.summary}
                      </p>

                      {project.links && project.links.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-[#6ee7cf]/30 bg-[#6ee7cf]/10 px-2.5 py-1 font-mono text-xs text-[#99f6e4] transition-colors hover:border-[#6ee7cf]/65 hover:bg-[#6ee7cf]/18"
                            >
                              <span>{link.label}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          ))}
                        </div>
                      )}

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => {
                            const selected = activeTag === tag
                            return (
                              <button
                                key={tag}
                                type="button"
                                onClick={() => toggleTag(tag)}
                                className={`rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                                  selected
                                    ? 'border-[#6ee7cf]/50 bg-[#6ee7cf]/15 text-[#99f6e4]'
                                    : 'border-white/8 bg-white/[0.02] text-slate-300 hover:border-white/25 hover:text-white'
                                }`}
                              >
                                {tag}
                              </button>
                            )
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isOpen ? null : project.id)
                          }
                          aria-expanded={isOpen}
                          className="inline-flex items-center gap-1 font-mono text-xs text-slate-400 transition-colors hover:text-[#6ee7cf]"
                        >
                          <span>{isOpen ? 'Hide notes' : 'Architecture'}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#6ee7cf]' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {isOpen && (
                        <div className="mt-4 border-t border-white/8 pt-4">
                          <ul className="space-y-1.5 text-sm leading-relaxed text-slate-300">
                            {project.architecture.map((point) => (
                              <li key={point} className="flex gap-2.5">
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#6ee7cf]" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </article>
                  )
                })}
              </div>
            </section>

            {/* Experience, Leadership & Recognition */}
            <section id="experience" className="scroll-mt-10">
              <div className="mb-6 flex items-baseline justify-between border-b border-white/8 pb-2.5">
                <h2 className="font-serif text-2xl font-normal tracking-[-0.01em] text-slate-100">
                  Experience &amp; Recognition
                </h2>
                <span className="font-mono text-[11px] text-slate-500">
                  2023 – present
                </span>
              </div>

              <ol className="relative space-y-6 border-l border-white/10 pl-5">
                {profile.timeline.map((item) => (
                  <li key={`${item.org}-${item.period}`} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full border border-[#6ee7cf]/80 bg-[#030408]"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[15px] font-medium text-slate-100">
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 transition-colors hover:text-[#6ee7cf]"
                          >
                            <span>{item.role}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
                          </a>
                        ) : (
                          item.role
                        )}
                      </h3>
                      <span className="font-mono text-xs tabular-nums text-slate-500">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-slate-400">{item.org}</p>
                    <p className="mt-1.5 max-w-[66ch] text-sm leading-relaxed text-slate-500">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Technical Stack */}
            <section id="stack" className="scroll-mt-10">
              <div className="mb-6 flex items-baseline justify-between border-b border-white/8 pb-2.5">
                <h2 className="font-serif text-2xl font-normal tracking-[-0.01em] text-slate-100">
                  Technical Stack
                </h2>
                <span className="font-mono text-[11px] text-slate-500">
                  tools &amp; focus
                </span>
              </div>

              <div className="divide-y divide-white/8 rounded-xl border border-white/8 bg-[#0a0e16]/72">
                {profile.stack.map((group) => (
                  <div
                    key={group.label}
                    className="grid gap-2.5 p-4 sm:grid-cols-[160px_1fr] sm:items-baseline"
                  >
                    <div className="text-sm font-medium text-slate-200">
                      {group.label}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-md border px-2 py-0.5 font-mono text-xs ${
                            group.highlight
                              ? 'border-[#6ee7cf]/30 bg-[#6ee7cf]/10 text-[#99f6e4]'
                              : 'border-white/8 bg-white/[0.02] text-slate-300'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </main>

          {/* Footer */}
          <footer className="mt-20 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-6 font-mono text-xs text-slate-500">
            <span>
              {profile.fullName} · {profile.location}
            </span>
            <span>Press ⌘K or / to navigate</span>
          </footer>
        </div>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onCopyEmail={copyEmail}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg border border-[#6ee7cf]/35 bg-[#0a0e16]/95 px-3.5 py-2.5 font-mono text-xs text-[#99f6e4] shadow-lg shadow-black/60"
        >
          <Check className="h-3.5 w-3.5 text-[#6ee7cf]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  )
}

export default App

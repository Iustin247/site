import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Copy,
  FileText,
  Globe,
  Hash,
  Search,
  X,
} from 'lucide-react'
import { profile } from '../data/profile'

interface CommandItem {
  id: string
  label: string
  hint: string
  group: 'Navigate' | 'Actions' | 'Links'
  icon: 'section' | 'copy' | 'file' | 'external'
  run: () => void
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onCopyEmail: () => void
}

export function CommandPalette({
  open,
  onClose,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const commands = useMemo<CommandItem[]>(() => {
    const jump = (id: string) => {
      onClose()
      const el = document.getElementById(id)
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    const openUrl = (url: string) => {
      window.open(url, '_blank', 'noopener,noreferrer')
      onClose()
    }

    const list: CommandItem[] = [
      {
        id: 'nav-about',
        label: 'Jump to About',
        hint: '#about',
        group: 'Navigate',
        icon: 'section',
        run: () => jump('about'),
      },
      {
        id: 'nav-projects',
        label: 'Jump to Selected Work',
        hint: '#projects',
        group: 'Navigate',
        icon: 'section',
        run: () => jump('projects'),
      },
      {
        id: 'nav-experience',
        label: 'Jump to Experience & Recognition',
        hint: '#experience',
        group: 'Navigate',
        icon: 'section',
        run: () => jump('experience'),
      },
      {
        id: 'nav-stack',
        label: 'Jump to Technical Stack',
        hint: '#stack',
        group: 'Navigate',
        icon: 'section',
        run: () => jump('stack'),
      },
      {
        id: 'act-email',
        label: 'Copy email address',
        hint: profile.links.email,
        group: 'Actions',
        icon: 'copy',
        run: () => {
          onCopyEmail()
          onClose()
        },
      },
      {
        id: 'act-cv',
        label: 'Open CV (PDF)',
        hint: 'cv.pdf',
        group: 'Actions',
        icon: 'file',
        run: () => openUrl(profile.links.cv),
      },
      {
        id: 'link-github',
        label: 'Open GitHub Profile',
        hint: 'github.com/Iustin247',
        group: 'Links',
        icon: 'external',
        run: () => openUrl(profile.links.github),
      },
      {
        id: 'link-derzis',
        label: 'Derzis Hospital+ — Projects',
        hint: 'sites.google.com',
        group: 'Links',
        icon: 'external',
        run: () =>
          openUrl('https://sites.google.com/cncv.ro/derzishospital/projects'),
      },
      {
        id: 'link-workly',
        label: 'Workly — GitHub Repo',
        hint: 'github.com/micuchichu/app',
        group: 'Links',
        icon: 'external',
        run: () => openUrl('https://github.com/micuchichu/app'),
      },
    ]

    if (profile.links.linkedin) {
      list.push({
        id: 'link-linkedin',
        label: 'Open LinkedIn',
        hint: 'linkedin.com',
        group: 'Links',
        icon: 'external',
        run: () => openUrl(profile.links.linkedin),
      })
    }

    return list
  }, [onClose, onCopyEmail])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q),
    )
  }, [commands, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0,
        )
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault()
        filtered[activeIndex].run()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, filtered, activeIndex, onClose])

  if (!open) return null

  const renderIcon = (icon: CommandItem['icon']) => {
    const cls = 'h-4 w-4 text-slate-400 shrink-0'
    switch (icon) {
      case 'section':
        return <Hash className={cls} />
      case 'copy':
        return <Copy className={cls} />
      case 'file':
        return <FileText className={cls} />
      case 'external':
        return <Globe className={cls} />
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#030408]/75 px-4 pt-[15vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-white/12 bg-[#0a0e16]/95 shadow-2xl shadow-black/70"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/8 px-4 py-3">
          <Search className="h-4 w-4 text-slate-500" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, links, or actions..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded p-1 text-slate-500 transition-colors hover:bg-white/5 hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-slate-500">
              No matching commands.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIndex
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.run}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      active
                        ? 'bg-[#6ee7cf]/12 text-slate-50'
                        : 'text-slate-300 hover:bg-white/4'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {renderIcon(item.icon)}
                      <span>{item.label}</span>
                    </span>
                    <span className="flex items-center gap-1 font-mono text-xs text-slate-500">
                      {item.hint}
                      {item.icon === 'external' && (
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                </li>
              )
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-white/8 px-4 py-2 font-mono text-[11px] text-slate-500">
          <span>↑↓ navigate · ↵ open</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  )
}

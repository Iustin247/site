import { useRef, useState, type FormEvent } from 'react'
import { Terminal } from 'lucide-react'
import { profile } from '../data/profile'

interface Entry {
  cmd: string
  out: string[]
}

const QUICK_CMDS = ['whoami', 'homelab', 'projects', 'stack', 'help'] as const

interface MiniTerminalProps {
  onCopyEmail: () => void
}

export function MiniTerminal({ onCopyEmail }: MiniTerminalProps) {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<Entry[]>([
    {
      cmd: 'whoami',
      out: [
        `${profile.fullName} — CS & IT @ FILS, POLITEHNICA Bucharest`,
        'Linux · Proxmox VE · TrueNAS SCALE/ZFS · Cloudflare Zero Trust',
      ],
    },
  ])
  const inputRef = useRef<HTMLInputElement>(null)

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return

    if (cmd === 'clear') {
      setHistory([])
      return
    }

    let out: string[] = []
    switch (cmd) {
      case 'help':
        out = [
          'Available commands: whoami, homelab, projects, stack, email, open derzis, open workly, open cv, clear',
        ]
        break
      case 'whoami':
        out = [
          `${profile.fullName} (${profile.location})`,
          '1st-year CS & IT @ FILS, POLITEHNICA Bucharest · President @ Asociația de Robotică Cantemir',
        ]
        break
      case 'homelab':
        out = [
          'node-01: TrueNAS SCALE · ZFS parity pools · Docker & Incus/LXC',
          'node-02: Dell PowerEdge R730 · Proxmox VE · GPU-partitioned VMs · Ollama/LM Studio',
          'ingress: Cloudflare Zero Trust tunnels (0 exposed inbound router ports)',
        ]
        break
      case 'projects':
        out = profile.projects.map((p) => `• ${p.title} (${p.period})`)
        break
      case 'stack':
        out = profile.stack.map((g) => `${g.label}: ${g.items.join(', ')}`)
        break
      case 'email':
        onCopyEmail()
        out = [`Copied ${profile.links.email} to clipboard.`]
        break
      case 'open derzis':
        window.open(
          'https://sites.google.com/cncv.ro/derzishospital/projects',
          '_blank',
          'noopener,noreferrer',
        )
        out = ['Opening Derzis Hospital+...']
        break
      case 'open workly':
        window.open(
          'https://github.com/micuchichu/app',
          '_blank',
          'noopener,noreferrer',
        )
        out = ['Opening github.com/micuchichu/app...']
        break
      case 'open cv':
        window.open(profile.links.cv, '_blank', 'noopener,noreferrer')
        out = ['Opening cv.pdf...']
        break
      default:
        out = [`command not found: ${cmd}. Type "help" to see available commands.`]
    }

    setHistory((prev) => [...prev.slice(-4), { cmd: raw.trim(), out }])
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    runCommand(input)
    setInput('')
  }

  return (
    <div
      className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#070b12]/85 backdrop-blur-xs"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 px-3.5 py-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
          <Terminal className="h-3.5 w-3.5 text-[#6ee7cf]" />
          <span>iustin@icleanu.xyz ~</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_CMDS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                runCommand(q)
              }}
              className="rounded border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-400 transition-colors hover:border-[#6ee7cf]/40 hover:text-[#6ee7cf]"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 p-3.5 font-mono text-xs leading-relaxed">
        {history.map((item, idx) => (
          <div key={`${item.cmd}-${idx}`} className="space-y-1">
            <div className="flex items-center gap-2 text-slate-300">
              <span className="text-[#6ee7cf]">$</span>
              <span>{item.cmd}</span>
            </div>
            {item.out.map((line) => (
              <div key={line} className="pl-4 text-slate-400">
                {line}
              </div>
            ))}
          </div>
        ))}

        <form onSubmit={onSubmit} className="flex items-center gap-2 pt-0.5">
          <span className="text-[#6ee7cf]">$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type a command (try 'homelab' or 'open derzis')..."
            aria-label="Interactive portfolio terminal"
            className="w-full bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none"
          />
        </form>
      </div>
    </div>
  )
}

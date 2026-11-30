export interface ExternalLink {
  label: string
  url: string
}

export interface ProjectItem {
  id: string
  title: string
  period: string
  summary: string
  architecture: string[]
  tags: string[]
  links?: ExternalLink[]
}

export interface TimelineItem {
  role: string
  org: string
  period: string
  detail: string
  url?: string
}

export interface StackGroup {
  label: string
  items: string[]
  highlight?: boolean
}

export const profile = {
  domain: 'icleanu.xyz',
  firstName: 'Iustin',
  lastName: 'Icleanu',
  fullName: 'Iustin Icleanu',
  status: 'Open to SWE / Infra Internships',
  headline:
    'Computer Science & IT undergraduate focused on Linux infrastructure, virtualization, and cybersecurity.',
  location: 'Bucharest, Romania',
  links: {
    github: 'https://github.com/Iustin247',
    // Add your LinkedIn URL here once ready (button appears automatically)
    linkedin: '',
    email: 'iustin.icleanu@gmail.com',
    cv: '/cv.pdf',
  },
  about: [
    'First-year Computer Science & Information Technology (English track) student at FILS, POLITEHNICA Bucharest.',
    'President of Asociația de Robotică Cantemir and former MasterMinds FTC Team Leader for 15 members—handling sponsorships, operations, and internal server infrastructure.',
    'Focused on building reliable Linux server environments, self-hosted storage and virtualization stacks, and strengthening core networking and cybersecurity fundamentals.',
  ],
  projects: [
    {
      id: 'multi-server-infra',
      title: 'Multi-Server Infrastructure & GPU Virtualization',
      period: '2023 – Present',
      summary:
        'Self-hosted TrueNAS SCALE storage/container node (ZFS, Docker, Incus/LXC) paired with a Dell PowerEdge R730 Proxmox VE server running GPU-partitioned Windows VMs and local inference behind Cloudflare Zero Trust tunnels.',
      architecture: [
        'TrueNAS SCALE manages ZFS parity pools, automated snapshots, and lightweight Docker / Incus (LXC) containers.',
        'Dell PowerEdge R730 runs Proxmox VE for fault-isolated VMs, including Hyper-V GPU-partitioned Windows environments.',
        'All remote access routes through outbound Cloudflare Zero Trust tunnels—HTTPS and access control with zero exposed inbound router ports.',
        'Custom domain email administration provisioned across the 15-member robotics organization.',
      ],
      tags: ['Proxmox VE', 'TrueNAS SCALE', 'ZFS', 'Docker', 'Incus/LXC', 'Cloudflare Zero Trust'],
    },
    {
      id: 'derzis-hospital',
      title: 'Derzis Hospital — NSS Contest & ISDC 2024',
      period: '2024',
      summary:
        'Award-winning orbital medical settlement design (Honorable Mention, National Space Society) envisioned around Saturn’s moon Enceladus, presented live at ISDC 2024 in Los Angeles.',
      architecture: [
        'Authored the Physics and IT systems sections of the Derzis Hospital space settlement technical proposal.',
        'Designed resilient internal computing and communications concepts for a closed orbital medical habitat.',
        'Co-presented the project to judges and international delegates at the International Space Development Conference in Los Angeles, USA.',
      ],
      tags: ['Systems Design', 'IT Architecture', 'Physics', 'ISDC 2024'],
      links: [
        {
          label: 'Derzis Hospital+',
          url: 'https://sites.google.com/cncv.ro/derzishospital/projects',
        },
      ],
    },
    {
      id: 'local-llm-mcp',
      title: 'Local LLM & MCP Agent Workflows',
      period: '2025 – Present',
      summary:
        'Self-hosted quantized GGUF inference deployment using Ollama and LM Studio paired with Model Context Protocol (MCP) integrations connecting coding agents directly to local tooling.',
      architecture: [
        'Runs quantized GGUF models locally via Ollama and LM Studio on dedicated homelab/workstation hardware.',
        'Integrates MCP servers to give local agent workflows structured tool access without manual copy-paste loops.',
        'Secured behind internal network segmentation and Cloudflare Zero Trust when accessed remotely.',
      ],
      tags: ['Ollama', 'LM Studio', 'GGUF', 'MCP', 'Linux'],
    },
    {
      id: 'workly-hackathon',
      title: 'Workly — Hardcore Entrepreneur 6.0',
      period: '2026',
      summary:
        '3rd-place team entry in the Hardcore Entrepreneur 6.0 competition—a short-form, reel-based job discovery and micro-service marketplace concept.',
      architecture: [
        'Collaborated with a multidisciplinary student team to take Workly from initial pitch to 3rd place.',
        'Focused on rapid product scoping, demo presentation, and competitive pitch delivery.',
      ],
      tags: ['3rd Place', 'Hackathon', 'Product Pitch', 'Team Project'],
      links: [
        {
          label: 'GitHub Repo',
          url: 'https://github.com/micuchichu/app',
        },
      ],
    },
  ] as ProjectItem[],
  timeline: [
    {
      role: 'B.Sc. Computer Science & IT (English Track)',
      org: 'FILS, POLITEHNICA Bucharest',
      period: '2026 – Present',
      detail: 'Undergraduate coursework in systems, programming, and computer engineering.',
    },
    {
      role: 'President & Team Leader',
      org: 'Asociația de Robotică Cantemir · MasterMinds FTC',
      period: '2023 – 2026',
      detail: 'Led a 15-member FTC organization; ran the R730 Proxmox server, custom email, sponsorships, and logistics.',
    },
    {
      role: '3rd Place — Team Member (Workly)',
      org: 'Hardcore Entrepreneur 6.0',
      period: '2026',
      detail: 'Placed 3rd in a competitive entrepreneurship and startup-building hackathon.',
      url: 'https://github.com/micuchichu/app',
    },
    {
      role: 'Honorable Mention & Presenter',
      org: 'NSS Space Settlement Contest · ISDC Los Angeles',
      period: '2024',
      detail: 'Contributed Physics & IT systems sections to Derzis Hospital and presented in Los Angeles, USA.',
      url: 'https://sites.google.com/cncv.ro/derzishospital/projects',
    },
  ] as TimelineItem[],
  stack: [
    {
      label: 'Systems & Infra',
      items: [
        'Linux (Arch, Debian)',
        'Proxmox VE',
        'TrueNAS SCALE',
        'ZFS',
        'Docker',
        'Incus / LXC',
        'Hyper-V GPU-P',
        'Cloudflare Zero Trust',
        'Git',
      ],
    },
    {
      label: 'Languages',
      items: ['Luau', 'C', 'Bash'],
    },
    {
      label: 'AI & Tooling',
      items: ['Ollama', 'LM Studio', 'GGUF Quantization', 'Model Context Protocol (MCP)'],
    },
    {
      label: 'Current Focus',
      items: ['ISC2 CC Prep', 'Networking Fundamentals', 'OverTheWire: Bandit'],
      highlight: true,
    },
  ] as StackGroup[],
} as const

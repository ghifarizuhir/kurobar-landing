import bentoAi from '../assets/figcraft/bento-ai@2x.webp';
import bentoClick from '../assets/figcraft/bento-click@2x.webp';
import bentoMedia from '../assets/figcraft/bento-media@2x.webp';
import bentoNotes from '../assets/figcraft/bento-notes@2x.webp';
import heroDesktop from '../assets/figcraft/hero-desktop-clean@2x.webp';
import iconLinux from '../assets/figcraft/icon-linux.svg';
import iconWindows from '../assets/figcraft/icon-windows.svg';
import logoMark from '../assets/figcraft/logo-mark.svg';
import workflowContinue from '../assets/figcraft/workflow-continue@2x.webp';
import workflowSpeak from '../assets/figcraft/workflow-speak@2x.webp';
import workflowTrigger from '../assets/figcraft/workflow-trigger@2x.webp';

export type ButtonVariant = 'dark' | 'outline' | 'muted' | 'light' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface Cta {
  label: string;
  href?: string;
  variant: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface StateCard {
  title: string;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export interface BentoCard extends StateCard {}

export interface WorkflowStep {
  tag: string;
  body: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export interface SpecRow {
  index: string;
  key: string;
  value: string;
}

export const site: {
  name: string;
  repo: string;
  docs: string;
  designSystem: string;
  architecture: string;
  releases: string;
} = {
  name: 'kurobar',
  repo: 'https://github.com/ghifarizuhir/kurobar',
  docs: 'https://github.com/ghifarizuhir/kurobar#readme',
  designSystem: 'https://github.com/ghifarizuhir/kurobar/blob/main/notch-mvp/DESIGN.md',
  architecture: 'https://github.com/ghifarizuhir/kurobar/blob/main/notch-mvp/ARCHITECTURE.md',
  releases: 'https://github.com/ghifarizuhir/kurobar/releases'
};

export const navLinks: NavLink[] = [
  { label: 'Features', href: '#features' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Specs', href: '#specs' },
  { label: 'Docs', href: site.docs }
];

export const navBrand: {
  wordmark: string;
  madeFor: string;
  logoMark: string;
  iconLinux: string;
  iconWindows: string;
} = {
  wordmark: 'kurobar',
  madeFor: 'Made for',
  logoMark,
  iconLinux,
  iconWindows
};

export const hero: {
  eyebrow: string;
  headline: string;
  sub: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  note: string;
  image: string;
  alt: string;
  width: number;
  height: number;
} = {
  eyebrow: 'Tauri v2 · Rust · Voice-First Desktop Overlay',
  headline: 'Stay in flow. Let the notch handle the rest.',
  sub: 'A weightless 560×284px desktop overlay for Linux & Windows. Voice notes, reminders, media control, and live AI quota—always one glance away.',
  primaryCta: { label: 'Star on GitHub', href: site.repo, variant: 'dark' },
  secondaryCta: { label: 'Coming soon', variant: 'outline', disabled: true },
  note: 'First build is on the way — star the repo to follow along.',
  image: heroDesktop,
  alt: 'kurobar notch demo cycling through expanded voice mode, 150×30 pill, and 96×6 mini bar over a desktop workspace',
  width: 1120,
  height: 640
};

export const notch: {
  clock: string;
  pillClock: string;
  transcript: string;
  record: string;
  battery: string;
  device: string;
} = {
  clock: '19:06 · Fri 11 Dec',
  pillClock: '18:59',
  transcript: '“Remind me to call Alex at…”',
  record: 'Release to send',
  battery: '84%',
  device: 'Headphones · 68%'
};

export interface PillTab {
  key: 'collapse' | 'ambient' | 'voice';
  index: string;
  label: string;
  title: string;
  description: string;
  meta: string;
}

export const pillConsole: {
  eyebrow: string;
  title: string;
  intro: string;
  tabs: PillTab[];
} = {
  eyebrow: '02 / INTERACTIVE STATES',
  title: 'One pill. Every ambient mode.',
  intro:
    'The same 150×30 pill collapses, stretches for the OS, and opens into a voice stage. Scroll to move through every state.',
  tabs: [
    {
      key: 'collapse',
      index: '01',
      label: 'Collapse',
      title: 'Small enough to disappear.',
      description:
        'The 150×30 pill shows the clock and AI mascot — or the next reminder when one is waiting. Snap it to a 96×6 bar.',
      meta: '150×30 · 96×6'
    },
    {
      key: 'ambient',
      index: '02',
      label: 'Ambient',
      title: 'The OS, in a glance.',
      description:
        'The same pill stretches into a 220×32 media player, 250×34 volume slider, 320×38 battery/Bluetooth/Caps Lock/AI quota peek, or 420×60 reminder.',
      meta: '220×32 · 250×34 · 320×38 · 420×60'
    },
    {
      key: 'voice',
      index: '03',
      label: 'Voice',
      title: 'One hover from a conversation.',
      description:
        'The pill opens into 520×265. VectorBot moves through idle, listening, thinking, speaking, and proactive while the transcript follows.',
      meta: '520×265 · 5 VectorBot states'
    }
  ]
};

export const bento: BentoCard[] = [
  {
    title: 'Voice-First Notes & Active Reminders',
    description: 'Dictate directly into structured SQLite cards, 1-click copy, inline edit & due badges.',
    image: bentoNotes,
    alt: 'kurobar notes panel with dictated note cards and reminders',
    width: 538,
    height: 287
  },
  {
    title: 'Media + Cover-Art Wash',
    description: 'MPRIS2 & WinRT SMTC playback with adaptive backdrop.',
    image: bentoMedia,
    alt: 'kurobar media player with Midnight City cover-art wash',
    width: 538,
    height: 287
  },
  {
    title: 'Real-Time AI Quota HUD',
    description: 'OpenRouter key limits + Claude, Codex & Gemini session tracking.',
    image: bentoAi,
    alt: 'kurobar AI usage panel with Claude Code quota ring',
    width: 538,
    height: 287
  },
  {
    title: 'OS-Native Click-Through & Focus Discipline',
    description: 'GDK region masking on Linux & SetWindowRgn on Windows. 265ms GPU-composited motion.',
    image: bentoClick,
    alt: 'kurobar transparent window click-through diagram',
    width: 538,
    height: 271
  }
];

export const workflow: WorkflowStep[] = [
  {
    tag: '01 · TRIGGER',
    body: 'Tap the top-center pill or trigger voice without leaving your active window.',
    image: workflowTrigger,
    alt: 'kurobar idle pill with clock',
    width: 339,
    height: 120
  },
  {
    tag: '02 · SPEAK',
    body: 'Gemini 2.5 Flash Lite processes intent and Edge-TTS replies with natural voice.',
    image: workflowSpeak,
    alt: 'kurobar listening state with microphone',
    width: 339,
    height: 120
  },
  {
    tag: '03 · CONTINUE',
    body: 'Notes & reminders persist to SQLite; notch collapses back to 150×30px or 96×6px.',
    image: workflowContinue,
    alt: 'kurobar reminder saved pill',
    width: 339,
    height: 120
  }
];

export const architecture: {
  eyebrow: string;
  title: string;
  description: string;
  stackLabel: string;
  chips: string[];
  specLabel: string;
  platformLabel: string;
  rows: SpecRow[];
} = {
  eyebrow: '05 / ARCHITECTURE',
  title: 'Engineered to be invisible.',
  description:
    'Built with Tauri v2 (Rust) and Svelte 5 for minimal memory footprint, native OS telemetry, and zero X11 window teleport glitches.',
  stackLabel: 'NATIVE STACK',
  chips: ['TAURI 2.0', 'SVELTE 5', 'SQLITE'],
  specLabel: 'SYSTEM SPEC',
  platformLabel: 'LINUX + WINDOWS',
  rows: [
    { index: '01', key: 'Window Footprint', value: '560 × 284 px fixed top-center overlay' },
    { index: '02', key: 'Click-Through Masking', value: 'GDK input_shape (Linux) · Win32 SetWindowRgn (Windows)' },
    { index: '03', key: 'AI & Voice Stack', value: 'OpenRouter (Gemini 2.5 Flash Lite) + Edge-TTS' },
    { index: '04', key: 'Local Persistence', value: 'SQLite (notes, reminders, settings)' }
  ]
};

export const footer: {
  eyebrow: string;
  headline: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  meta: string;
  brandMeta: string;
  copyright: string;
  links: NavLink[];
} = {
  eyebrow: 'GET STARTED',
  headline: 'Ready to declutter your desktop?',
  primaryCta: { label: 'Star on GitHub', href: site.repo, variant: 'light', size: 'lg' },
  secondaryCta: { label: 'Coming soon', variant: 'ghost', size: 'lg', disabled: true },
  meta: 'FREE & OPEN SOURCE · LINUX + WINDOWS',
  brandMeta: 'OPEN SOURCE DESKTOP OVERLAY',
  copyright: 'kurobar · Open Source Desktop Overlay',
  links: [
    { label: 'GitHub', href: site.repo },
    { label: 'Design System', href: site.designSystem },
    { label: 'Architecture', href: site.architecture },
    { label: 'Releases', href: site.releases }
  ]
};

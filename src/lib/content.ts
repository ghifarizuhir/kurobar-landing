import heroDesktop from '../assets/figcraft/hero-desktop-clean@2x.webp';
import iconLinux from '../assets/figcraft/icon-linux.svg';
import iconWindows from '../assets/figcraft/icon-windows.svg';
import logoMark from '../assets/figcraft/logo-mark.svg';

export type ButtonVariant = 'dark' | 'outline' | 'muted' | 'light' | 'ghost' | 'contrast';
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

export interface StoryIndexItem {
  key: 'notes' | 'media' | 'quota' | 'click';
  title: string;
  description: string;
}

export interface WorkflowStep {
  key: 'trigger' | 'speak' | 'continue';
  index: string;
  label: string;
  body: string;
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
  latestRelease: string;
} = {
  name: 'kurobar',
  repo: 'https://github.com/ghifarizuhir/kurobar-core',
  docs: 'https://github.com/ghifarizuhir/kurobar-core#readme',
  designSystem: 'https://github.com/ghifarizuhir/kurobar-core/blob/main/notch-mvp/DESIGN.md',
  architecture: 'https://github.com/ghifarizuhir/kurobar-core/blob/main/notch-mvp/ARCHITECTURE.md',
  releases: 'https://github.com/ghifarizuhir/kurobar-core/releases',
  latestRelease: 'https://github.com/ghifarizuhir/kurobar-core/releases/latest'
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
  eyebrow: 'Dynamic Island-style overlay for Linux & Windows',
  headline: 'Stay in flow. Let the notch handle the rest.',
  sub: 'Ask for a note or reminder without leaving the window you’re in. Music, battery, and AI limits sit in the same pill.',
  primaryCta: { label: 'Download latest', href: site.latestRelease, variant: 'dark' },
  secondaryCta: { label: 'Star on GitHub', href: site.repo, variant: 'outline' },
  note: 'Linux AppImage and .deb, Windows MSI and NSIS. Free on GitHub Releases.',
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
  key: 'collapse' | 'ambient' | 'voice' | 'work';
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
  eyebrow: '02 / ONE PILL',
  title: 'One pill. From a line to a workspace.',
  intro:
    'It shrinks to a line, opens into a voice stage, then into notes, playback, and AI limits. Same window, same pill, all day. Scroll through the states.',
  tabs: [
    {
      key: 'collapse',
      index: '01',
      label: 'Collapse',
      title: 'Small enough to disappear.',
      description:
        'The 150×30 pill shows the clock and AI mascot, or the next reminder when one is waiting. Snap it to a 96×6 bar.',
      meta: '150×30 · 96×6'
    },
    {
      key: 'ambient',
      index: '02',
      label: 'Ambient',
      title: 'The OS, in a glance.',
      description:
        'Control music and check the battery without opening a panel.',
      meta: '220×32 · 250×34 · 320×38 · 420×60'
    },
    {
      key: 'voice',
      index: '03',
      label: 'Voice',
      title: 'One hover from a conversation.',
      description:
        'The pill opens into a voice stage. The bot listens, thinks, speaks, and reacts while the transcript follows.',
      meta: '520×265 · 5 voice states'
    },
    {
      key: 'work',
      index: '04',
      label: 'Everyday',
      title: 'The window you were already in.',
      description:
        'Notes, playback, and AI limits open in the same pill. Clicks outside it pass through to the app underneath.',
      meta: '560×284'
    }
  ]
};

export const storyIndex: StoryIndexItem[] = [
  {
    key: 'notes',
    title: 'Notes that start as speech',
    description: 'Dictate a thought and get a structured card with due dates, copy, and inline edits.'
  },
  {
    key: 'media',
    title: 'Music without the player window',
    description: 'Control playback from the pill. Cover art tints the overlay to match.'
  },
  {
    key: 'quota',
    title: 'AI limits before they hit',
    description: 'Live usage for OpenRouter, Claude, Codex, and Gemini in one glance.'
  },
  {
    key: 'click',
    title: 'Clicks go through',
    description: 'Clicks pass through to the app underneath. The overlay doesn’t take focus.'
  }
];

export const workflow: WorkflowStep[] = [
  {
    key: 'trigger',
    index: '01',
    label: 'TRIGGER',
    body: 'Click the top-center pill or hold to talk. Your active window stays active.'
  },
  {
    key: 'speak',
    index: '02',
    label: 'SPEAK',
    body: 'Ask for a reminder or a note. It replies out loud and captures the request.'
  },
  {
    key: 'continue',
    index: '03',
    label: 'CONTINUE',
    body: 'The reminder is saved and the pill collapses back to a line. It’s there next time.'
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
  eyebrow: '04 / ARCHITECTURE',
  title: 'Engineered to be invisible.',
  description:
    'Built with Tauri v2 (Rust) and Svelte 5. One 560×284 transparent window, native OS integration, and no window teleporting on X11.',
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
  eyebrow: 'AVAILABLE NOW',
  headline: 'Your next note is one glance away.',
  primaryCta: { label: 'Download latest', href: site.latestRelease, variant: 'light', size: 'lg' },
  secondaryCta: { label: 'Star on GitHub', href: site.repo, variant: 'ghost', size: 'lg' },
  meta: 'MIT licensed for Linux and Windows. Latest release on GitHub.',
  brandMeta: 'TAURI + SVELTE',
  copyright: '© 2026 kurobar',
  links: [
    { label: 'GitHub', href: site.repo },
    { label: 'Design System', href: site.designSystem },
    { label: 'Architecture', href: site.architecture },
    { label: 'Releases', href: site.releases }
  ]
};

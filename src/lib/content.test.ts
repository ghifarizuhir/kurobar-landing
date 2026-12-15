import { describe, expect, it } from 'vitest';
import {
  architecture,
  footer,
  hero,
  navLinks,
  pillConsole,
  site,
  storyIndex,
  workflow
} from './content';

describe('site content', () => {
  it('uses the canonical links and anchor labels', () => {
    expect(site.repo).toBe('https://github.com/ghifarizuhir/kurobar-core');
    expect(site.docs).toBe('https://github.com/ghifarizuhir/kurobar-core#readme');
    expect(site.designSystem).toBe(
      'https://github.com/ghifarizuhir/kurobar-core/blob/main/notch-mvp/DESIGN.md'
    );
    expect(site.architecture).toBe(
      'https://github.com/ghifarizuhir/kurobar-core/blob/main/notch-mvp/ARCHITECTURE.md'
    );
    expect(site.releases).toBe('https://github.com/ghifarizuhir/kurobar-core/releases');
    expect(site.latestRelease).toBe(
      'https://github.com/ghifarizuhir/kurobar-core/releases/latest'
    );
    expect(navLinks.map((link) => link.label)).toEqual(['Features', 'Workflow', 'Specs', 'Docs']);
    expect(navLinks.slice(0, 3).map((link) => link.href)).toEqual([
      '#features',
      '#workflow',
      '#specs'
    ]);
  });

  it('points download CTAs to the latest release and GitHub CTAs to the repo', () => {
    expect(hero.primaryCta.label).toBe('Download latest');
    expect(hero.primaryCta.href).toBe(site.latestRelease);
    expect(hero.secondaryCta.label).toBe('Star on GitHub');
    expect(hero.secondaryCta.href).toBe(site.repo);
    expect(hero.secondaryCta.disabled).toBeUndefined();
    expect(footer.primaryCta.label).toBe('Download latest');
    expect(footer.primaryCta.href).toBe(site.latestRelease);
    expect(footer.secondaryCta.label).toBe('Star on GitHub');
    expect(footer.secondaryCta.href).toBe(site.repo);
    expect(footer.secondaryCta.disabled).toBeUndefined();
  });

  it('has the expected section counts and content', () => {
    expect(pillConsole.tabs).toHaveLength(4);
    expect(pillConsole.tabs.map((tab) => tab.key)).toEqual([
      'collapse',
      'ambient',
      'voice',
      'work'
    ]);
    expect(pillConsole.tabs.map((tab) => tab.title)).toEqual([
      'Small enough to disappear.',
      'The OS, in a glance.',
      'One hover from a conversation.',
      'The window you were already in.'
    ]);
    expect(storyIndex).toHaveLength(4);
    expect(storyIndex.map((card) => card.key)).toEqual(['notes', 'media', 'quota', 'click']);
    expect(workflow).toHaveLength(3);
    expect(workflow.map((step) => step.key)).toEqual(['trigger', 'speak', 'continue']);
    expect(architecture.rows).toHaveLength(4);
    expect(hero.width).toBe(1120);
    expect(hero.height).toBe(640);
  });
});

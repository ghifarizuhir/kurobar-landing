import { describe, expect, it } from 'vitest';
import {
  architecture,
  bento,
  footer,
  hero,
  navLinks,
  pillConsole,
  site,
  workflow
} from './content';

describe('site content', () => {
  it('uses the canonical links and anchor labels', () => {
    expect(site.repo).toBe('https://github.com/ghifarizuhir/kurobar');
    expect(navLinks.map((link) => link.label)).toEqual(['Features', 'Workflow', 'Specs', 'Docs']);
    expect(navLinks.slice(0, 3).map((link) => link.href)).toEqual(['#bento', '#workflow', '#specs']);
  });

  it('keeps the GitHub primary CTA and links both secondary CTAs to releases', () => {
    expect(hero.primaryCta.label).toBe('Star on GitHub');
    expect(hero.primaryCta.href).toBe(site.repo);
    expect(hero.secondaryCta.label).toBe('Watch releases');
    expect(hero.secondaryCta.href).toBe(site.releases);
    expect(hero.secondaryCta.disabled).toBeUndefined();
    expect(footer.primaryCta.label).toBe('Star on GitHub');
    expect(footer.secondaryCta.label).toBe('Watch releases');
    expect(footer.secondaryCta.href).toBe(site.releases);
    expect(footer.secondaryCta.disabled).toBeUndefined();
  });

  it('has the expected section counts and content', () => {
    expect(pillConsole.tabs).toHaveLength(3);
    expect(pillConsole.tabs.map((tab) => tab.key)).toEqual(['collapse', 'ambient', 'voice']);
    expect(pillConsole.tabs.map((tab) => tab.title)).toEqual([
      'Small enough to disappear.',
      'The OS, in a glance.',
      'One hover from a conversation.'
    ]);
    expect(bento).toHaveLength(4);
    expect(bento.map((card) => card.key)).toEqual(['notes', 'media', 'quota', 'click']);
    expect(workflow).toHaveLength(3);
    expect(workflow.map((step) => step.key)).toEqual(['trigger', 'speak', 'continue']);
    expect(architecture.rows).toHaveLength(4);
    expect(hero.width).toBe(1120);
    expect(hero.height).toBe(640);
  });
});

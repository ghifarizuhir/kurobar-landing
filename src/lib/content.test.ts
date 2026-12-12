import { describe, expect, it } from 'vitest';
import {
  architecture,
  bento,
  footer,
  hero,
  navLinks,
  site,
  states,
  workflow
} from './content';

describe('site content', () => {
  it('uses the canonical links and anchor labels', () => {
    expect(site.repo).toBe('https://github.com/ghifarizuhir/kurobar');
    expect(navLinks.map((link) => link.label)).toEqual(['Features', 'Workflow', 'Specs', 'Docs']);
    expect(navLinks.slice(0, 3).map((link) => link.href)).toEqual(['#features', '#workflow', '#specs']);
  });

  it('keeps the GitHub primary CTA and the coming-soon secondary CTA', () => {
    expect(hero.primaryCta.label).toBe('Star on GitHub');
    expect(hero.primaryCta.href).toBe(site.repo);
    expect(hero.secondaryCta.disabled).toBe(true);
    expect(hero.secondaryCta.label).toBe('Coming soon');
    expect(footer.primaryCta.label).toBe('Star on GitHub');
    expect(footer.secondaryCta.disabled).toBe(true);
  });

  it('has the expected section counts and image dimensions', () => {
    expect(states).toHaveLength(3);
    expect(bento).toHaveLength(4);
    expect(workflow).toHaveLength(3);
    expect(architecture.rows).toHaveLength(4);
    expect(hero.width).toBe(1120);
    expect(hero.height).toBe(640);
    expect(states[0].width).toBe(339);
    expect(states[0].height).toBe(126);
    expect(bento[3].height).toBe(271);
    expect(workflow[0].width).toBe(339);
    expect(workflow[0].height).toBe(120);
  });
});

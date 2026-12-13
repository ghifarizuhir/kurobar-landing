import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Workflow from './Workflow.svelte';
import { workflow } from '../lib/content';

describe('Workflow', () => {
  it('renders the three-step pipeline with live notch visuals', () => {
    const { body } = render(Workflow);
    const text = body.replaceAll('&amp;', '&');

    expect(body).toContain('id="workflow"');
    expect(text).toContain('03 / WORKFLOW');
    expect(text).toContain('Three seconds from thought to saved');
    expect((body.match(/class="workflow-step\b/g) || []).length).toBe(3);

    for (const step of workflow) {
      expect(text).toContain(`${step.index} · ${step.label}`);
      expect(text).toContain(step.body);
    }

    expect(text).toContain('Click the pill or hold to talk');
    expect(text).toContain('Reminder set');
    expect(text).toContain('Call Alex · 4:00 PM');
    expect(text).toContain('SQLITE');
    expect(body).not.toContain('<img');
  });
});

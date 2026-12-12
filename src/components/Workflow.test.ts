import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Workflow from './Workflow.svelte';
import { workflow } from '../lib/content';

describe('Workflow', () => {
  it('renders the three workflow steps under the workflow anchor', () => {
    const { body } = render(Workflow);
    const text = body.replaceAll('&amp;', '&');

    expect(body).toContain('id="workflow"');
    expect(text).toContain('04 / WORKFLOW');
    expect(text).toContain('Three seconds from thought to saved');
    expect((body.match(/class="step-card hover-lift/g) || []).length).toBe(3);

    for (const step of workflow) {
      expect(text).toContain(step.tag);
      expect(text).toContain(step.body);
      expect(body).toContain(`alt="${step.alt}"`);
    }

    expect((body.match(/alt="[^"]*kurobar/g) || []).length).toBe(3);
  });
});

// @vitest-environment jsdom
import { beforeAll, describe, expect, it } from 'vitest';
import type { StepKind } from '@/shared/types';
import { describeElement, findStepElement } from './elementSelectors';

beforeAll(() => {
  if (!globalThis.CSS?.escape) {
    globalThis.CSS = { escape: (value: string) => value.replace(/([^\w-])/g, '\\$1') } as typeof CSS;
  }
});

function expectEachFindsItself(selector: string, kind: StepKind) {
  const elements = [...document.querySelectorAll(selector)];
  expect(elements.length).toBeGreaterThan(1);
  for (const element of elements) {
    expect(findStepElement({ ...describeElement(element), kind })).toBe(element);
  }
}

describe('describeElement', () => {
  it('records the chosen radio button, not the first one that shares its name', () => {
    document.body.innerHTML = `
      <fieldset>
        <label><input type="radio" name="employmentType" value="Full-time" /> Full-time</label>
        <label><input type="radio" name="employmentType" value="Part-time" /> Part-time</label>
        <label><input type="radio" name="employmentType" value="Contract" /> Contract</label>
      </fieldset>`;
    expectEachFindsItself('input', 'check');
  });

  it('records the clicked button when several share a name', () => {
    document.body.innerHTML = `
      <form>
        <button name="decision" value="approve">Approve</button>
        <button name="decision" value="reject">Reject</button>
      </form>`;
    expectEachFindsItself('button', 'click');
  });

  it('still prefers the name when only one control has it', () => {
    document.body.innerHTML = '<form><input name="email" /></form>';
    expect(describeElement(document.querySelector('input')!).selector).toBe('input[name="email"]');
  });
});

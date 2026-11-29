// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, it, vi } from 'vitest';
import { CompilerMemoDemo } from './CompilerMemoDemo';
import { ManualMemoDemo } from './ManualMemoDemo';

// React が管理する input は、ネイティブの setter で値を入れてから input イベントを送る
const type = (input: HTMLInputElement, value: string) => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
};

it('手動メモ化も React Compiler も、無関係な更新では子を再レンダーしない', () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);

  for (const Demo of [ManualMemoDemo, CompilerMemoDemo]) {
    const onRender = vi.fn();
    const renders = (name: string) => onRender.mock.calls.filter(([n]) => n === name).length;
    const container = document.createElement('div');
    const root = createRoot(container);

    act(() => root.render(<Demo onRender={onRender} />));
    expect(renders('list')).toBe(1);

    const countButton = container.querySelector('button')!;
    act(() => countButton.click());
    expect(countButton.textContent).toBe('count: 1');
    expect(renders('list')).toBe(1);
    // useMemo の再計算を数えられるのは手動版だけ
    if (Demo === ManualMemoDemo) expect(renders('filter')).toBe(1);

    act(() => type(container.querySelector('input')!, 'su'));
    expect(renders('list')).toBe(2);
    expect([...container.querySelectorAll('li')].map((li) => li.textContent)).toEqual(['suzuki']);
    if (Demo === ManualMemoDemo) expect(renders('filter')).toBe(2);

    act(() => root.unmount());
  }
});

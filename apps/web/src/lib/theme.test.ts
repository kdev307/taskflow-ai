import { describe, expect, it, vi } from 'vitest';
import { THEME_STORAGE_KEY, themeInitScript } from '@/lib/theme';

function runInitScript(getItem: (key: string) => string | null) {
  const remove = vi.fn();
  const run = new Function('localStorage', 'document', themeInitScript);
  run({ getItem }, { documentElement: { classList: { remove } } });
  return remove;
}

describe('themeInitScript', () => {
  it('removes the dark class when light is saved', () => {
    const remove = runInitScript((key) => (key === THEME_STORAGE_KEY ? 'light' : null));
    expect(remove).toHaveBeenCalledWith('dark');
  });

  it.each([null, 'dark', 'unknown'])('keeps the dark default when %s is saved', (saved) => {
    expect(runInitScript(() => saved)).not.toHaveBeenCalled();
  });

  it('keeps the dark default when storage is blocked', () => {
    const remove = runInitScript(() => {
      throw new Error('blocked');
    });
    expect(remove).not.toHaveBeenCalled();
  });
});

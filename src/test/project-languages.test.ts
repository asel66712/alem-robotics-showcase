import { describe, expect, it } from 'vitest';
import { splitProjectLanguages } from '../lib/project-languages';

describe('project language boundaries', () => {
  it('identifies the three saved markers without altering their text', () => {
    const text = '(ҚАЗ) Қазақша ақпарат.\n\n(ENG) English text.\n\n(РУС) Русский текст.';
    const parts = splitProjectLanguages(text);
    expect(parts.map(part => part.language)).toEqual(['kk', 'en', 'ru']);
    expect(parts.map(part => part.text).join('')).toBe(text);
  });

  it('preserves unmarked text and text before the first marker', () => {
    expect(splitProjectLanguages('Жоба сипаттамасы')).toEqual([{ language: null, text: 'Жоба сипаттамасы' }]);
    const text = 'Кіріспе\n(ҚАЗ) Мәтін';
    expect(splitProjectLanguages(text).map(part => part.text).join('')).toBe(text);
    expect(splitProjectLanguages(text)[0]?.language).toBeNull();
  });
});
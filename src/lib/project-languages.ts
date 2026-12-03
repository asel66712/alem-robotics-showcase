export type ProjectLanguage = 'kk' | 'en' | 'ru';
export type ProjectTextPart = { language: ProjectLanguage | null; text: string };

// Keep the saved text intact; markers only identify presentation boundaries.
export function splitProjectLanguages(text: string): ProjectTextPart[] {
  const matches = [...text.matchAll(/\((ҚАЗ|ENG|РУС)\)/gu)];
  if (matches.length === 0) return [{ language: null, text }];
  const parts: ProjectTextPart[] = [];
  const first = matches[0];
  if (first && first.index > 0 && text.slice(0, first.index).trim()) {
    parts.push({ language: null, text: text.slice(0, first.index) });
  }
  matches.forEach((match, index) => {
    const language = match[1] === 'ҚАЗ' ? 'kk' : match[1] === 'ENG' ? 'en' : 'ru';
    parts.push({ language, text: text.slice(match.index, matches[index + 1]?.index ?? text.length) });
  });
  return parts;
}
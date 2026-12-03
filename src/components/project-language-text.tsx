import { splitProjectLanguages } from '@/lib/project-languages';

const languageClasses = {
  kk: 'border-language-kazakh bg-language-kazakh/5 text-language-kazakh',
  en: 'border-language-english bg-language-english/5 text-language-english',
  ru: 'border-language-russian bg-language-russian/5 text-language-russian',
};

export function ProjectLanguageText({ text }: { text: string }) {
  return (
    <div className="mt-4 space-y-4">
      {splitProjectLanguages(text).map((part, index) => (
        <p
          key={index}
          lang={part.language ?? undefined}
          className={`whitespace-pre-line break-words text-sm leading-relaxed ${part.language ? `border-l-2 py-3 pl-4 pr-3 ${languageClasses[part.language]}` : 'text-muted-foreground'}`}
        >
          {part.text.trim()}
        </p>
      ))}
    </div>
  );
}
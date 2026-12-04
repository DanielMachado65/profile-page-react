import { portfolioCopy, portfolioLocales, type PortfolioLanguage } from "../portfolioCopy";

export function LanguagePicker({ language, onLanguageChange }: {
  language: PortfolioLanguage;
  onLanguageChange: (language: PortfolioLanguage) => void;
}) {
  return (
    <div
      role="group"
      aria-label={portfolioCopy[language].languagePicker}
      className="inline-flex gap-1 rounded-full border border-zinc-200 bg-white p-1 shadow-sm"
    >
      {(["pt", "en"] as const).map((option) => (
        <button
          key={option}
          type="button"
          lang={portfolioLocales[option].tag}
          aria-pressed={language === option}
          onClick={() => onLanguageChange(option)}
          className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-zinc-600 transition hover:bg-zinc-100 aria-pressed:bg-blue-50 aria-pressed:text-blue-800 focus-visible:outline-2 focus-visible:outline-blue-700"
        >
          {portfolioLocales[option].label}
        </button>
      ))}
    </div>
  );
}

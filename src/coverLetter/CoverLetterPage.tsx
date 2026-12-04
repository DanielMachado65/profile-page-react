import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Clipboard, FileDown, Link2, WandSparkles } from "lucide-react";
import { LanguagePicker } from "../components/LanguagePicker";
import { getProfile } from "../constants";
import { portfolioBasePath, usePortfolioLanguage } from "../portfolioLanguage";
import { coverLetterCopy } from "./copy";
import { buildCoverLetterPrompt, type JobDetails } from "./prompt";
import { PrintCoverLetter } from "./PrintCoverLetter";

const panelClass = "min-w-0 rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-7";
const fieldClass = "w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-base text-zinc-900 placeholder:text-zinc-400 focus-visible:border-blue-600 focus-visible:outline-2 focus-visible:outline-blue-600";
const primaryActionClass = "inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-500";
const secondaryActionClass = "inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-800 transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

type JobError = "missingJob" | "invalidUrl";
type CopyStatus = "copied" | "copyFailed";

function isHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function CoverLetterPage() {
  const { language, changeLanguage } = usePortfolioLanguage();
  const copy = coverLetterCopy[language];
  const profile = useMemo(() => getProfile(language), [language]);
  const [job, setJob] = useState<JobDetails | null>(null);
  const [jobError, setJobError] = useState<JobError | null>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus | null>(null);
  const [letter, setLetter] = useState("");
  const promptField = useRef<HTMLTextAreaElement>(null);
  const prompt = useMemo(() => job ? buildCoverLetterPrompt(job, profile, language) : "", [job, profile, language]);
  const printableLetter = letter.trim();

  useEffect(() => {
    document.title = `${copy.letter} - ${profile.name}`;
  }, [copy.letter, profile.name]);

  function generatePrompt(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const url = String(form.get("url") ?? "").trim();
    const description = String(form.get("description") ?? "").trim();
    const emphasis = String(form.get("emphasis") ?? "").trim();

    if (!url && !description) {
      setJobError("missingJob");
      return;
    }
    if (url && !isHttpUrl(url)) {
      setJobError("invalidUrl");
      return;
    }

    setJobError(null);
    setCopyStatus(null);
    setJob({ url, description, emphasis });
  }

  function clearPrompt() {
    setJob(null);
    setJobError(null);
    setCopyStatus(null);
  }

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopyStatus("copied");
    } catch {
      promptField.current?.focus();
      promptField.current?.select();
      setCopyStatus("copyFailed");
    }
  }

  return (
    <>
      <main className="portfolio-screen min-h-screen bg-zinc-50 text-zinc-900">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-5 sm:px-6">
          <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <a
              href={`${portfolioBasePath}?lang=${language}`}
              className="rounded-md text-sm font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >
              {copy.back}
            </a>
            <LanguagePicker
              language={language}
              onLanguageChange={(next) => {
                changeLanguage(next);
                setCopyStatus(null);
              }}
            />
          </header>

          <div className="mb-6 space-y-2">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{copy.title}</h1>
            <p className="max-w-xl text-base leading-relaxed text-zinc-600">{copy.intro}</p>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-2">
            <section aria-labelledby="job-heading" className={panelClass}>
              <h2 id="job-heading" className="mb-5 flex items-center gap-2 text-lg font-semibold">
                <Link2 aria-hidden="true" className="h-5 w-5 text-blue-700" />
                {copy.listing}
              </h2>
              <form noValidate onSubmit={generatePrompt} onChange={clearPrompt} className="grid gap-4">
                <div className="grid gap-1.5">
                  <label htmlFor="job-url" className="text-sm font-semibold">{copy.jobUrl}</label>
                  <input
                    id="job-url"
                    name="url"
                    type="url"
                    autoComplete="off"
                    placeholder="https://..."
                    aria-describedby={jobError ? "job-help job-error" : "job-help"}
                    aria-invalid={jobError === "invalidUrl" || undefined}
                    className={fieldClass}
                  />
                  <p id="job-help" className="text-sm text-zinc-600">{copy.jobHelp}</p>
                </div>

                <div className="grid gap-1.5">
                  <label htmlFor="job-description" className="text-sm font-semibold">
                    {copy.jobDescription} <span className="font-normal text-zinc-500">({copy.optional})</span>
                  </label>
                  <textarea id="job-description" name="description" rows={4} className={`${fieldClass} resize-y`} />
                </div>

                <div className="grid gap-1.5">
                  <label htmlFor="job-emphasis" className="text-sm font-semibold">
                    {copy.emphasis} <span className="font-normal text-zinc-500">({copy.optional})</span>
                  </label>
                  <textarea
                    id="job-emphasis"
                    name="emphasis"
                    rows={2}
                    placeholder={copy.emphasisPlaceholder}
                    className={`${fieldClass} resize-y`}
                  />
                </div>

                {jobError && <p id="job-error" role="alert" className="text-sm font-medium text-red-700">{copy[jobError]}</p>}

                <button type="submit" className={`w-fit ${primaryActionClass}`}>
                  <WandSparkles aria-hidden="true" className="h-4 w-4" />
                  {copy.generate}
                </button>
              </form>

              {prompt && (
                <div className="mt-6 grid gap-3 border-t border-zinc-200 pt-5">
                  <label htmlFor="cover-letter-prompt" className="font-semibold">{copy.prompt}</label>
                  <p id="prompt-help" className="text-sm text-zinc-600">{copy.promptHelp}</p>
                  <textarea
                    id="cover-letter-prompt"
                    ref={promptField}
                    value={prompt}
                    readOnly
                    rows={6}
                    aria-describedby="prompt-help"
                    className={`${fieldClass} resize-y bg-zinc-50 text-sm`}
                  />
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={copyPrompt} className={primaryActionClass}>
                      <Clipboard aria-hidden="true" className="h-4 w-4" />
                      {copy.copyPrompt}
                    </button>
                    <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" className={secondaryActionClass}>
                      {copy.openChat}
                    </a>
                  </div>
                  <p role="status" className="text-sm text-zinc-600">{copyStatus ? copy[copyStatus] : ""}</p>
                </div>
              )}
            </section>

            <section aria-labelledby="cover-letter-label" className={panelClass}>
              <label id="cover-letter-label" htmlFor="cover-letter-body" className="block text-lg font-semibold">{copy.letter}</label>
              <p id="letter-help" className="mt-1.5 text-sm text-zinc-600">{copy.letterHelp}</p>
              <textarea
                id="cover-letter-body"
                value={letter}
                onChange={(event) => setLetter(event.target.value)}
                placeholder={copy.letterPlaceholder}
                aria-describedby="letter-help"
                className={`${fieldClass} mt-4 min-h-72 resize-y leading-relaxed`}
              />
              <button
                type="button"
                onClick={() => window.print()}
                disabled={!printableLetter}
                className={`mt-4 ${primaryActionClass}`}
              >
                <FileDown aria-hidden="true" className="h-4 w-4" />
                {copy.exportPdf}
              </button>
              <p className="mt-2 text-sm text-zinc-600">{copy.pdfHelp}</p>
            </section>
          </div>
        </div>
      </main>
      {printableLetter && <PrintCoverLetter profile={profile} language={language} letter={printableLetter} />}
    </>
  );
}

import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { contactMeta, getProfile, languageMeta, type Profile } from "./constants";
import { portfolioCopy, portfolioLocales, type PortfolioCopy, type PortfolioLanguage } from "./portfolioCopy";
import { PrintResume } from "./components/PrintResume";
import { TimelineItem } from "./components/TimelineItem";
import {
  Languages,
  GraduationCap,
  MapPin,
  Server,
  MonitorSmartphone,
  Code2,
  BriefcaseBusiness,
  Sparkles,
  Calendar,
  FileDown,
  Download,
} from "lucide-react";

const YEAR_RE = /\b(19|20)\d{2}\b/;
const MS_YEAR = 1000 * 60 * 60 * 24 * 365.25;

function parseYearFast(value: string): number {
  const match = String(value).match(YEAR_RE);
  if (!match) return 0;
  const year = Number(match[0]);
  if (!Number.isFinite(year)) return 0;
  // Construct a UTC date to avoid TZ drift
  return Date.UTC(year, 0, 1);
}

export type PeriodRange = { start: number; end: number };
// eslint-disable-next-line react-refresh/only-export-components
export function extractPeriodRange(period?: string): PeriodRange {
  if (!period) return { start: 0, end: 0 };
  const segments = period
    .split(/[–-]/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (segments.length === 0) return { start: 0, end: 0 };

  if (segments.length === 1) {
    const year = parseYearFast(segments[0]);
    return { start: year, end: year };
  }

  const start = parseYearFast(segments[0]);
  const end = parseYearFast(segments[segments.length - 1]);
  return { start, end };
}

// Static map of stack icons
const stackIconMap = {
  backend: Server,
  frontend: MonitorSmartphone,
  cloud: Server,
  observability: Code2,
} as const;

// ---------- Hooks ----------
function useReveal<T extends HTMLElement = HTMLElement>(threshold = 0.2, rootMargin = "0px") {
  const elementRef = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = elementRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref: elementRef, visible } as const;
}

// rAF-based scroll progress for smoother, throttled updates
function useRafScrollProgress(targetRef: React.RefObject<HTMLElement>) {
  const [progress, setProgress] = useState(0);
  const tickingRef = useRef(false);

  const compute = useCallback(() => {
    const node = targetRef.current;
    if (!node) return 0;

    const rect = node.getBoundingClientRect();
    const viewport = window.innerHeight || 1;
    const total = rect.height || 1;

    if (rect.bottom <= 0) return 0;
    if (rect.top >= viewport) return 0;

    const distanceIntoView = viewport - rect.top;
    const raw = (distanceIntoView / (viewport + total)) * 100;
    return Math.max(0, Math.min(100, raw));
  }, [targetRef]);

  const onScrollOrResize = useCallback(() => {
    if (tickingRef.current) return;
    tickingRef.current = true;
    requestAnimationFrame(() => {
      tickingRef.current = false;
      setProgress(compute());
    });
  }, [compute]);

  useEffect(() => {
    setProgress(compute());
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [onScrollOrResize, compute]);

  return progress;
}

// ---------- Memoized leaf components ----------
const EducationItem = React.memo(function EducationItem({
  e,
}: {
  e: Profile["education"][number];
}) {
  return (
    <li
      className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow"
    >
      <div className="space-y-1">
        <p className="text-sm font-semibold text-zinc-900 md:text-base">{e.course}</p>
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{e.period}</p>
        <p className="text-sm text-zinc-600">{e.org}</p>
      </div>
      {e.location && (
        <div className="mt-4 flex justify-end">
          <span className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-medium text-zinc-600">
            <MapPin className="h-4 w-4" /> {e.location}
          </span>
        </div>
      )}
    </li>
  );
});

const LanguageItem = React.memo(function LanguageItem({
  l,
}: {
  l: Profile["languages"][number];
}) {
  const styles = languageMeta[l.level];
  return (
    <li className="rounded-2xl border border-zinc-200 bg-white px-4 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${styles.iconWrap}`}>
            <Languages className="h-5 w-5" />
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-zinc-800 md:text-base">{l.name}</span>
            <span className="text-xs text-zinc-500">{l.caption}</span>
          </div>
        </div>
        <span className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${styles.badge}`}>
          {l.levelLabel}
        </span>
      </div>
      <div className={`mt-4 h-2 w-full overflow-hidden rounded-full ${styles.track}`}>
        <div className={`h-full rounded-full bg-gradient-to-r ${styles.bar}`} style={{ width: `${styles.percent}%` }} />
      </div>
    </li>
  );
});

const StackItem = React.memo(function StackItem({
  stack,
}: {
  stack: Profile["techStacks"][number];
}) {
  const Icon = stackIconMap[stack.id];
  return (
    <li className="rounded-2xl border border-zinc-200 bg-white px-4 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100 text-blue-500">
          <Icon className="h-5 w-5" />
        </span>
        <div className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{stack.area}</span>
          <p className="text-sm leading-snug text-zinc-700">{stack.items.join(" • ")}</p>
        </div>
      </div>
    </li>
  );
});

const languageStorageKey = "portfolio-language";
const downloadBase = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/downloads`;

function DocumentDownload({ filename, children }: {
  filename: string;
  children: string;
}) {
  return (
    <a
      href={`${downloadBase}/${filename}`}
      download={filename}
      className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-3 py-2.5 text-sm font-semibold text-blue-800 shadow-sm transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
    >
      <Download aria-hidden="true" className="h-4 w-4 shrink-0" />
      {children}
    </a>
  );
}

function getInitialLanguage(): PortfolioLanguage {
  const requested = new URLSearchParams(window.location.search).get("lang");
  if (requested === "pt" || requested === "en") return requested;

  try {
    return window.localStorage.getItem(languageStorageKey) === "en" ? "en" : "pt";
  } catch {
    return "pt";
  }
}

export default function ResumePage() {
  const [language, setLanguage] = useState(getInitialLanguage);
  const profile = useMemo(() => getProfile(language), [language]);
  const copy = portfolioCopy[language];
  const locale = portfolioLocales[language].tag;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = copy.pageTitle(profile.name);
  }, [locale, copy, profile.name]);

  function changeLanguage(next: PortfolioLanguage) {
    setLanguage(next);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(window.history.state, "", url);

    try {
      window.localStorage.setItem(languageStorageKey, next);
    } catch {
      // The current URL keeps the selection when storage is unavailable.
    }
  }

  return (
    <>
      <PortfolioScreen profile={profile} copy={copy} language={language} onLanguageChange={changeLanguage} />
      <PrintResume profile={profile} copy={copy} language={language} />
    </>
  );
}

function PortfolioScreen({ profile, copy, language, onLanguageChange }: {
  profile: Profile;
  copy: PortfolioCopy;
  language: PortfolioLanguage;
  onLanguageChange: (language: PortfolioLanguage) => void;
}) {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const lineProgress = useRafScrollProgress(timelineRef as React.RefObject<HTMLElement>);
  const { tag: locale, resumeDocxFile, coverLetterPdfFile, coverLetterDocxFile } = portfolioLocales[language];

  const profileInitials = useMemo(() => {
    return profile.name
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("")
      .slice(0, 2);
  }, [profile.name]);

  const currentDateLabel = useMemo(() => {
    const label = new Date()
      .toLocaleDateString(locale, { month: "short", year: "numeric" })
      .replace(/\./g, "");
    return label.toLocaleUpperCase(locale);
  }, [locale]);

  const experienceSummary = useMemo(() => {
    const ranges = profile.experiences
      .map((exp) => extractPeriodRange(exp.period))
      .filter((range) => range.start > 0);

    if (ranges.length === 0) return "";

    const earliestStart = Math.min(...ranges.map((r) => r.start));
    const totalYears = (Date.now() - earliestStart) / MS_YEAR;

    const { seniority } = copy;
    let proficiency = seniority.junior;
    if (totalYears >= 10) proficiency = seniority.specialist;
    else if (totalYears >= 6) proficiency = seniority.senior;
    else if (totalYears >= 3) proficiency = seniority.mid;

    const hasFullYear = totalYears >= 1;
    const duration = new Intl.NumberFormat(locale, {
      style: "unit",
      unit: hasFullYear ? "year" : "month",
      unitDisplay: "long",
      maximumFractionDigits: hasFullYear ? 1 : 0,
    }).format(hasFullYear ? totalYears : totalYears * 12);
    return copy.experienceDuration(duration, proficiency);
  }, [copy, locale, profile.experiences]);

  // Reveal sections
  const educationReveal = useReveal(0.2);
  const languagesReveal = useReveal(0.2);
  const stackReveal = useReveal(0.2);

  const revealBase = "transition-all duration-700 ease-out";
  const hiddenDown = "translate-y-6 opacity-0";
  const shown = "translate-y-0 opacity-100";

  return (
    <main className="portfolio-screen min-h-screen bg-zinc-50 text-zinc-800">
      <header className="mx-auto max-w-6xl px-6 pt-6 pb-6">
        <div className="mb-5 flex justify-end">
          <div role="group" aria-label={copy.languagePicker} className="inline-flex gap-1 rounded-full border border-zinc-200 bg-white p-1 shadow-sm">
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
        </div>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center">
          <div>
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-[28px] border border-white bg-gradient-to-br from-blue-100 via-white to-blue-50 shadow-md ring-4 ring-blue-100/70 sm:h-36 sm:w-36">
                {profile.photo ? (
                  <img
                    src={profile.photo}
                    alt={copy.photoAlt(profile.name)}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="text-xl font-semibold text-blue-700">{profileInitials}</span>
                )}
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{profile.name}</h1>
                <p className="text-lg text-zinc-600 mt-1">{profile.title}</p>
                {experienceSummary && <p className="text-sm text-zinc-500 mt-2">{experienceSummary}</p>}
              </div>
            </div>
            <div className="mt-4 grid gap-2">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <FileDown aria-hidden="true" className="h-4 w-4 shrink-0" />
                  {copy.exportPdf}
                </button>
                <DocumentDownload filename={resumeDocxFile}>
                  {copy.downloadResumeDocx}
                </DocumentDownload>
              </div>
              <div className="flex flex-wrap gap-2">
                <DocumentDownload filename={coverLetterPdfFile}>{copy.downloadCoverLetter}</DocumentDownload>
                <DocumentDownload filename={coverLetterDocxFile}>
                  {copy.downloadCoverLetterDocx}
                </DocumentDownload>
              </div>
            </div>
          </div>

          <nav className="grid min-w-0 gap-3 sm:grid-cols-2" aria-label={copy.contactDetails}>
            {profile.contacts.map((c) => {
              const { icon: Icon, card, iconWrap } = contactMeta[c.id];
              const isExternal = c.href.startsWith("http");
              const [githubDomain, githubHandle] = c.id === "github" ? c.value.split("/") : [];
              return (
                <a
                  key={c.id}
                  href={c.href}
                  className={`group flex min-w-0 items-center gap-3 rounded-2xl border bg-white/80 px-4 py-3 shadow-sm transition hover:-translate-y-0.5 ${card}`}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${iconWrap}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex min-w-0 flex-col text-left">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">{c.label}</span>
                    <span className="wrap-anywhere text-sm font-semibold text-zinc-800">
                      {githubHandle ? (
                        <>
                          {githubDomain}/<wbr />
                          <span className="whitespace-nowrap">{githubHandle}</span>
                        </>
                      ) : c.value}
                    </span>
                  </span>
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 grid gap-6">
        {/* Summary */}
        <section className={`rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm ${revealBase}`}>
          <header className="flex items-center gap-3 pb-5 border-b border-zinc-100">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-100 text-blue-500">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-zinc-900">{copy.summary.title}</h2>
              <p className="text-xs text-zinc-500">{copy.summary.subtitle}</p>
            </div>
          </header>
          <p className="mt-5 text-sm leading-relaxed text-zinc-700 md:text-base">{profile.summary}</p>
        </section>

        <section className={`rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm ${revealBase}`}>
          <header className="flex items-center gap-3 pb-6 border-b border-zinc-100">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 text-blue-500">
              <BriefcaseBusiness className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-xl font-semibold text-zinc-900">{copy.experience.title}</h2>
              <p className="text-sm text-zinc-500">{copy.experience.subtitle}</p>
            </div>
          </header>

          <div ref={timelineRef} className="relative mt-6">
            <span className="pointer-events-none absolute left-0 top-0 -translate-x-1/2 h-full w-px bg-zinc-200 md:left-1/2" />
            {/* Use transform for cheaper layout updates */}
            <span
              className="pointer-events-none absolute left-0 top-0 -translate-x-1/2 w-[3px] h-full origin-top rounded-full bg-gradient-to-b from-blue-500 via-blue-400 to-blue-600 transform-gpu transition-transform duration-300 ease-out will-change-transform md:left-1/2"
              style={{ transform: `scaleY(${progressToScale(lineProgress)})` }}
            />
            <span className="pointer-events-none absolute left-1/2 -top-3 -translate-x-1/2 -translate-y-full hidden items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-500 md:inline-flex">
              <Calendar className="h-4 w-4" /> {currentDateLabel}
            </span>
            <ol className="grid gap-6 md:gap-10">
              {profile.experiences.map((exp, i) => (
                <TimelineItem key={exp.company} exp={exp} side={i % 2 === 0 ? "left" : "right"} copy={copy} />
              ))}
            </ol>
          </div>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <section
            ref={educationReveal.ref}
            className={`rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm ${revealBase} ${educationReveal.visible ? shown : hiddenDown}`}
          >
            <header className="flex items-center gap-3 pb-5 border-b border-zinc-100">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-100 text-blue-500">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-semibold text-zinc-900">{copy.education.title}</h2>
                <p className="text-xs text-zinc-500">{copy.education.subtitle}</p>
              </div>
            </header>
            <ul className="mt-5 flex flex-col gap-4">
              {profile.education.map((e) => (
                <EducationItem key={e.period} e={e} />
              ))}
            </ul>
          </section>

          <section
            ref={languagesReveal.ref}
            className={`rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm ${revealBase} ${languagesReveal.visible ? shown : hiddenDown}`}
          >
            <header className="flex items-center gap-3 pb-5 border-b border-zinc-100">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-100 text-blue-500">
                <Languages className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-semibold text-zinc-900">{copy.languages.title}</h2>
                <p className="text-xs text-zinc-500">{copy.languages.subtitle}</p>
              </div>
            </header>
            <ul className="mt-5 flex flex-col gap-3">
              {profile.languages.map((l) => (
                <LanguageItem key={l.name} l={l} />
              ))}
            </ul>
          </section>

          <section
            ref={stackReveal.ref}
            className={`md:col-span-2 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm ${revealBase} ${stackReveal.visible ? shown : hiddenDown}`}
          >
            <header className="flex items-center gap-3 pb-5 border-b border-zinc-100">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-100 text-blue-500">
                <Code2 className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-semibold text-zinc-900">{copy.stack.title}</h2>
                <p className="text-xs text-zinc-500">{copy.stack.subtitle}</p>
              </div>
            </header>
            <ul className="mt-5 flex flex-col gap-3">
              {profile.techStacks.map((stack) => (
                <StackItem key={stack.id} stack={stack} />
              ))}
            </ul>
          </section>
        </div>
      </section>

      <footer className="mx-auto max-w-5xl px-6 py-10 text-xs text-zinc-500">
        {copy.lastUpdated} · {new Date().toLocaleDateString(locale)}
      </footer>
    </main>
  );
}

// Helper for transforming percentage to scaleY (0..1)
function progressToScale(percent: number) {
  const clamped = Math.max(0, Math.min(100, percent || 0));
  return clamped / 100;
}

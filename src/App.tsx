import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { contactMeta, languageMeta, profile } from "./constants";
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
  "Back-end": Server,
  "Front-end": MonitorSmartphone,
  "DevOps / Cloud": Server,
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
  e: { course: string; period: string; org: string; location: string };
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
      <div className="mt-4 flex justify-end">
        <span className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-medium text-zinc-600">
          <MapPin className="h-4 w-4" /> {e.location}
        </span>
      </div>
    </li>
  );
});

const LanguageItem = React.memo(function LanguageItem({
  l,
}: {
  l: { name: string; level: string };
}) {
  const styles = languageMeta[l.level as keyof typeof languageMeta] ?? languageMeta.default;
  return (
    <li className="rounded-2xl border border-zinc-200 bg-white px-4 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${styles.iconWrap}`}>
            <Languages className="h-5 w-5" />
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-zinc-800 md:text-base">{l.name}</span>
            {styles.caption && <span className="text-xs text-zinc-500">{styles.caption}</span>}
          </div>
        </div>
        <span className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${styles.badge}`}>
          {l.level}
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
  stack: { area: string; items: readonly string[] };
}) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Icon = (stackIconMap as any)[stack.area] ?? Code2;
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

export default function ResumePage() {
  return (
    <>
      <PortfolioScreen />
      <PrintResume />
    </>
  );
}

function PortfolioScreen() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const lineProgress = useRafScrollProgress(timelineRef as React.RefObject<HTMLElement>);

  const profileInitials = useMemo(() => {
    const name = profile?.name || "";
    return name
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("")
      .slice(0, 2);
  }, []);

  const currentDateLabel = useMemo(() => {
    const label = new Date()
      .toLocaleDateString("pt-BR", { month: "short", year: "numeric" })
      .replace(/\./g, "");
    return label.toLocaleUpperCase();
  }, []);

  const experienceSummary = useMemo(() => {
    const ranges = profile.experiences
      .map((exp: { period?: string }) => extractPeriodRange(exp.period))
      .filter((r: PeriodRange) => r.start > 0);

    if (ranges.length === 0) return { label: "", years: 0 };

    const earliestStart = Math.min(...ranges.map((r) => r.start));
    const totalYears = (Date.now() - earliestStart) / MS_YEAR;

    let proficiency = "Júnior" as "Júnior" | "Pleno" | "Sênior" | "Especialista";
    if (totalYears >= 10) proficiency = "Especialista";
    else if (totalYears >= 6) proficiency = "Sênior";
    else if (totalYears >= 3) proficiency = "Pleno";

    const formattedYears = totalYears >= 1 ? `${totalYears.toFixed(1)} anos` : `${Math.round(totalYears * 12)} meses`;
    return { label: `≈ ${formattedYears} de experiência · Nível ${proficiency}`, years: totalYears };
  }, []);

  // Reveal sections
  const educationReveal = useReveal(0.2);
  const languagesReveal = useReveal(0.2);
  const stackReveal = useReveal(0.2);

  const revealBase = "transition-all duration-700 ease-out";
  const hiddenDown = "translate-y-6 opacity-0";
  const shown = "translate-y-0 opacity-100";

  return (
    <main className="portfolio-screen min-h-screen bg-zinc-50 text-zinc-800">
      <header className="mx-auto max-w-6xl px-6 pt-10 pb-6">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center">
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-[28px] border border-white bg-gradient-to-br from-blue-100 via-white to-blue-50 shadow-md ring-4 ring-blue-100/70 sm:h-36 sm:w-36">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={`Foto de ${profile.name}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span className="text-xl font-semibold text-blue-700">{profileInitials}</span>
              )}
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{profile.name || "Nome do Usuário"}</h1>
              <p className="text-lg text-zinc-600 mt-1">{profile.title}</p>
              {experienceSummary.label && <p className="text-sm text-zinc-500 mt-2">{experienceSummary.label}</p>}
              <button
                type="button"
                onClick={() => window.print()}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <FileDown aria-hidden="true" className="h-4 w-4 shrink-0" />
                Exportar PDF
              </button>
            </div>
          </div>

          <nav className="grid min-w-0 gap-3 sm:grid-cols-2" aria-label="Informações de contato">
            {profile.contacts?.map((c: {
              id?: string;
              label: string;
              value: string;
              href?: string;
            }) => {
              const meta = contactMeta[c.label as keyof typeof contactMeta] ?? contactMeta.default;
              const { icon: Icon, card, iconWrap } = meta;
              const isExternal = c.href?.startsWith("http");
              const key = c.id || c.href || c.value || c.label;
              return (
                <a
                  key={key}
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
                    <span className="wrap-anywhere text-sm font-semibold text-zinc-800">{c.value}</span>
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
              <h2 className="text-lg font-semibold text-zinc-900">Resumo</h2>
              <p className="text-xs text-zinc-500">Perfil profissional e áreas de atuação</p>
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
              <h2 className="text-xl font-semibold text-zinc-900">Experiência profissional</h2>
              <p className="text-sm text-zinc-500">Projetos recentes, impacto e tecnologias chave</p>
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
                <TimelineItem key={exp.company} exp={exp} side={i % 2 === 0 ? "left" : "right"} />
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
                <h2 className="text-lg font-semibold text-zinc-900">Educação</h2>
                <p className="text-xs text-zinc-500">Formação acadêmica e programas recentes</p>
              </div>
            </header>
            <ul className="mt-5 flex flex-col gap-4">
              {profile.education?.map((e: { course: string; period: string; org: string; location: string }) => (
                <EducationItem key={`${e.course}-${e.period}`} e={e} />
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
                <h2 className="text-lg font-semibold text-zinc-900">Idiomas</h2>
                <p className="text-xs text-zinc-500">Proficiência em comunicação</p>
              </div>
            </header>
            <ul className="mt-5 flex flex-col gap-3">
              {profile.languages?.map((l: { name: string; level: string }) => (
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
                <h2 className="text-lg font-semibold text-zinc-900">Stack técnico</h2>
                <p className="text-xs text-zinc-500">Principais ecossistemas em que atuo</p>
              </div>
            </header>
            <ul className="mt-5 flex flex-col gap-3">
              {profile.techStacks?.map((stack: { area: string; items: readonly string[] }) => (
                <StackItem key={stack.area} stack={stack} />
              ))}
            </ul>
          </section>
        </div>
      </section>

      <footer className="mx-auto max-w-5xl px-6 py-10 text-xs text-zinc-500">Última atualização: {new Date().toLocaleDateString()}</footer>
    </main>
  );
}

// Helper for transforming percentage to scaleY (0..1)
function progressToScale(percent: number) {
  const clamped = Math.max(0, Math.min(100, percent || 0));
  return clamped / 100;
}

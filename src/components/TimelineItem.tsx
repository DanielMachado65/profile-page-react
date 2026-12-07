import { useEffect, useId, useRef, useState } from "react";
import { Calendar, Building2, Clock3, MapPin } from "lucide-react";
import { formatExperiencePeriod, formatExperienceTenure, type Experience } from "../constants";
import type { PortfolioCopy, PortfolioLanguage } from "../portfolioCopy";
import { Details } from "./Details";

export function TimelineItem({ exp, side, copy, language }: {
    exp: Experience;
    side: "left" | "right";
    copy: PortfolioCopy;
    language: PortfolioLanguage;
}) {
    const [open, setOpen] = useState(false);
    const detailsId = useId();
    const isLeft = side === "left";
    const tenure = formatExperienceTenure(exp.period, language);

    const itemRef = useRef<HTMLLIElement | null>(null);
    const [visible, setVisible] = useState(() => typeof IntersectionObserver === "undefined");

    useEffect(() => {
        const node = itemRef.current;
        if (visible || !node) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.15 }
        );
        observer.observe(node);

        return () => observer.disconnect();
    }, [visible]);

    const entryAnimation = visible
        ? "translate-x-0 opacity-100"
        : isLeft
            ? "-translate-x-6 opacity-0"
            : "translate-x-6 opacity-0";

    return (
        <li ref={itemRef} className="relative md:grid md:grid-cols-2">
            <span className="absolute left-0 top-5 h-3 w-3 -translate-x-1/2 rounded-full bg-blue-500 ring-4 ring-blue-200 md:left-1/2" />
            <div className={isLeft ? "pl-5 md:pl-0 md:pr-12" : "pl-5 md:col-start-2 md:pl-12"}>
                <article className={`space-y-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-[transform,opacity] duration-700 ease-out sm:p-5 motion-reduce:translate-x-0 motion-reduce:opacity-100 ${entryAnimation}`}>
                    <header className="space-y-2">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                            <h3 className="text-lg font-semibold text-zinc-900">{exp.role}</h3>
                            {exp.period && (
                                <div className="flex flex-wrap gap-2 text-xs font-medium text-zinc-600">
                                    <span className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-1">
                                        <Calendar aria-hidden="true" className="h-4 w-4 text-blue-500" />
                                        {formatExperiencePeriod(exp.period, language)}
                                    </span>
                                    {tenure && (
                                        <span className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-1">
                                            <Clock3 aria-hidden="true" className="h-4 w-4 text-blue-500" />
                                            {tenure}
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                        <p className="flex items-center gap-2 text-sm font-semibold text-zinc-700">
                            <Building2 aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-500" /> {exp.company}
                        </p>
                        {exp.companyContext && <p className="text-sm text-zinc-600">{exp.companyContext}</p>}
                        {exp.location && (
                            <p className="flex items-center gap-2 text-sm text-zinc-600">
                                <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-500" /> {exp.location}
                            </p>
                        )}
                    </header>

                    {exp.bullets[0] && <p className="text-sm leading-relaxed text-zinc-700">{exp.bullets[0]}</p>}
                    {exp.result && <p className="text-sm font-semibold leading-relaxed text-blue-800">{exp.result}</p>}

                    <div className="border-t border-zinc-100 pt-3">
                        <button
                            type="button"
                            onClick={() => setOpen((value) => !value)}
                            className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                            aria-expanded={open}
                            aria-controls={detailsId}
                        >
                            {open ? copy.hideDetails : copy.showDetails}
                        </button>
                        <div id={detailsId} hidden={!open}>
                            <Details exp={exp} copy={copy} />
                        </div>
                    </div>
                </article>
            </div>
        </li>
    );
}

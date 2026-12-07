import type { Experience } from "../constants";
import type { PortfolioCopy } from "../portfolioCopy";

export function Details({ exp, copy }: { exp: Experience; copy: PortfolioCopy }) {
    return (
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-700">
            {exp.bullets.length > 1 && (
                <ul className="ml-5 list-disc space-y-2">
                    {exp.bullets.slice(1).map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
            )}
            {exp.projects && (
                <section>
                    <h4 className="font-semibold text-zinc-900">{copy.projects}</h4>
                    <ul className="mt-2 space-y-3">
                        {exp.projects.map(({ id, name, description, validation, result, link }) => (
                            <li key={id} className="rounded-xl border border-zinc-100 bg-zinc-50 p-3">
                                <h5 className="font-semibold text-zinc-900">{name}</h5>
                                <p className="mt-1">{description}{validation && ` ${validation}`}</p>
                                {result && <p className="mt-2 font-semibold text-blue-800">{result}</p>}
                                {link && (
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-2 inline-block font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
                                    >
                                        {link.label}
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>
                </section>
            )}
            <p><span className="font-semibold text-zinc-900">{copy.technologies}</span> · {exp.stack}</p>
        </div>
    );
}

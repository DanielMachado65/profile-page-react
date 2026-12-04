import { formatPeriod, type Experience, type Profile } from "../constants";
import type { PortfolioCopy, PortfolioLanguage } from "../portfolioCopy";
import { PrintIdentity } from "./PrintIdentity";

function PrintExperience({ exp }: { exp: Experience }) {
  return (
    <article className="resume-entry">
      <h3>{exp.role} · {exp.company}</h3>
      {(exp.location || exp.period) && (
        <p className="resume-meta">
          {[exp.location, exp.period && formatPeriod(exp.period, " - ")].filter(Boolean).join(" · ")}
        </p>
      )}
      {exp.companyContext && <p className="resume-context">{exp.companyContext}</p>}
      <ul className="resume-bullets">
        {exp.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
        {exp.projects?.map(({ name, description }) => <li key={name}>{description}</li>)}
      </ul>
    </article>
  );
}

export function PrintResume({ profile, copy, language }: {
  profile: Profile;
  copy: PortfolioCopy;
  language: PortfolioLanguage;
}) {
  return (
    <article className="resume-print">
      <PrintIdentity profile={profile} portfolioLabel={copy.portfolioLink} language={language} />

      <section>
        <h2>{copy.summary.title}</h2>
        <p>{profile.summary}</p>
      </section>

      <section>
        <h2>{copy.experience.title}</h2>
        {profile.experiences.map((exp) => <PrintExperience key={exp.company} exp={exp} />)}
      </section>

      <section className="resume-skills">
        <h2>{copy.resumeSkills}</h2>
        <ul>
          {profile.techStacks.map(({ id, area, items }) => (
            <li key={id}><strong>{area}</strong> · {items.join(", ")}</li>
          ))}
        </ul>
      </section>

      <section className="resume-education">
        <h2>{copy.resumeEducation}</h2>
        <ul>
          {profile.education.map(({ course, org, period }) => (
            <li key={course}>
              <h3>{course}</h3>
              <p className="resume-meta">{org} · {formatPeriod(period, " - ")}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="resume-languages">
        <h2>{copy.languages.title}</h2>
        <p>{profile.languages.map(({ name, levelLabel }) => `${name} (${levelLabel})`).join(" · ")}</p>
      </section>
    </article>
  );
}

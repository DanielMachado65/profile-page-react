import { formatPeriod, type Experience, type Profile } from "../constants";
import type { PortfolioCopy, PortfolioLanguage } from "../portfolioCopy";
import "./PrintResume.css";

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
  const portfolioUrl = new URL(profile.portfolioUrl);
  portfolioUrl.searchParams.set("lang", language);
  const directContacts = profile.contacts.filter(({ id }) => id === "phone" || id === "email");
  const publicProfiles = profile.contacts.filter(({ href }) => href.startsWith("https://"));

  return (
    <article className="resume-print">
      <div className="resume-identity">
        <h1>{profile.name}</h1>
        <p className="resume-title">{profile.title}</p>
        <address>
          <p>{directContacts.map(({ href, value }) => <a key={href} href={href}>{value}</a>)}</p>
          <p>
            {publicProfiles.map(({ href, value }) => <a key={href} href={href}>{value}</a>)}
            <a href={portfolioUrl.href}>{copy.portfolioLink}</a>
          </p>
        </address>
      </div>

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

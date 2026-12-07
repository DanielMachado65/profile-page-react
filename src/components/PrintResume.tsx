import { formatExperiencePeriod, formatPeriod, type Experience, type Profile } from "../constants";
import type { PortfolioCopy, PortfolioLanguage } from "../portfolioCopy";
import { targetedResumes, type ResumeVariant, type TargetedResume } from "../resumeVariants";
import { PrintIdentity } from "./PrintIdentity";

function PrintExperience({ exp, language, target }: {
  exp: Experience;
  language: PortfolioLanguage;
  target?: TargetedResume;
}) {
  const projects = [...(exp.projects ?? [])];
  if (target) {
    const order: readonly string[] = target.projectOrder;
    const rank = (id: string) => {
      const index = order.indexOf(id);
      return index === -1 ? order.length : index;
    };
    projects.sort((first, second) => rank(first.id) - rank(second.id));
  }
  const projectsFirst = target?.id === "seniorEngineer";
  const responsibilities = exp.bullets.map((bullet, index) => (
    <li key={bullet}>
      {bullet}
      {index === 0 && exp.result && <> <strong>{exp.result}</strong></>}
    </li>
  ));
  const projectBullets = projects.map(({ id, description, validation, result }) => (
    <li key={id}>
      {(projectsFirst ? [validation, description, result] : [description, validation, result]).filter(Boolean).join(" ")}
    </li>
  ));

  return (
    <article className="resume-entry">
      <h3>{exp.role} · {exp.company}</h3>
      {(exp.location || exp.period) && (
        <p className="resume-meta">
          {[exp.location, exp.period && formatExperiencePeriod(exp.period, language, " - ")].filter(Boolean).join(" · ")}
        </p>
      )}
      {exp.companyContext && <p className="resume-context">{exp.companyContext}</p>}
      <ul className="resume-bullets">
        {projectsFirst ? projectBullets : responsibilities}
        {projectsFirst ? responsibilities : projectBullets}
      </ul>
    </article>
  );
}

export function PrintResume({ profile, copy, language, variant }: {
  profile: Profile;
  copy: PortfolioCopy;
  language: PortfolioLanguage;
  variant: ResumeVariant;
}) {
  const target = language === "en" ? targetedResumes.find(({ id }) => id === variant) : undefined;

  return (
    <article className="resume-print resume-document">
      <PrintIdentity profile={profile} portfolioLabel={copy.portfolioLink} language={language} headline={target?.headline} />

      <section>
        <h2>{copy.summary.title}</h2>
        <p>{target?.summary ?? profile.summary}</p>
      </section>

      <section>
        <h2>{copy.experience.title}</h2>
        {profile.experiences.map((exp) => (
          <PrintExperience key={exp.company} exp={exp} language={language} target={target} />
        ))}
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

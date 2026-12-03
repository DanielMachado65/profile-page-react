import { formatPeriod, profile, type Experience } from "../constants";
import "./PrintResume.css";

function PrintExperience({ exp }: { exp: Experience }) {
  return (
    <article className="resume-entry">
      <header className="resume-row">
        <h3>{exp.company}</h3>
        {exp.period && <span>{formatPeriod(exp.period, " - ")}</span>}
      </header>
      <p className="resume-role">
        {exp.role}{exp.location && <span> · {exp.location}</span>}
      </p>
      {exp.companyContext && <p className="resume-context">{exp.companyContext}</p>}
      <ul className="resume-bullets">
        {exp.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
      </ul>
      {exp.projects && (
        <ul className="resume-projects">
          {exp.projects.map(({ name, description, link }) => (
            <li key={name}>
              <h4>{link ? <a href={link.href}>{name}</a> : name}</h4>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      )}
      <p className="resume-stack"><strong>Tecnologias</strong> · {exp.stack}</p>
    </article>
  );
}

export function PrintResume() {
  return (
    <article className="resume-print">
      <header className="resume-identity">
        <div>
          <h1>{profile.name}</h1>
          <p className="resume-title">{profile.title}</p>
        </div>
        <address>
          {profile.contacts.map(({ href, value }) => <a key={href} href={href}>{value}</a>)}
        </address>
      </header>
      <p className="resume-summary">{profile.summary}</p>

      <section>
        <h2>Experiência profissional</h2>
        {profile.experiences.map((exp) => <PrintExperience key={exp.company} exp={exp} />)}
      </section>

      <div className="resume-credentials">
        <section>
          <h2>Formação</h2>
          <ul>
            {profile.education.map(({ course, org, period }) => (
              <li key={course}>
                <h3>{course}</h3>
                <p>{org} · {formatPeriod(period, " - ")}</p>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Idiomas</h2>
          <ul>
            {profile.languages.map(({ name, level }) => (
              <li key={name}><strong>{name}</strong> · {level}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="resume-skills">
        <h2>Tecnologias</h2>
        <dl>
          {profile.techStacks.map(({ area, items }) => (
            <div key={area}>
              <dt>{area}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}

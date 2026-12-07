import type { Profile } from "../constants";
import type { PortfolioLanguage } from "../portfolioCopy";
import "./PrintResume.css";

export function PrintIdentity({ profile, portfolioLabel, language, headline = profile.title }: {
  profile: Profile;
  portfolioLabel: string;
  language: PortfolioLanguage;
  headline?: string;
}) {
  const portfolioUrl = new URL(profile.portfolioUrl);
  portfolioUrl.searchParams.set("lang", language);
  const directContacts = profile.contacts.filter(({ id }) => id === "phone" || id === "email");
  const publicProfiles = profile.contacts.filter(({ href }) => href.startsWith("https://"));

  return (
    <div className="resume-identity">
      <h1>{profile.name}</h1>
      <p className="resume-title">{headline}</p>
      <address>
        <p>{directContacts.map(({ href, value }) => <a key={href} href={href}>{value}</a>)}</p>
        <p>
          {publicProfiles.map(({ href, value }) => <a key={href} href={href}>{value}</a>)}
          <a href={portfolioUrl.href}>{portfolioLabel}</a>
        </p>
      </address>
    </div>
  );
}

import type { Profile } from "../constants";
import { PrintIdentity } from "../components/PrintIdentity";
import { portfolioCopy, type PortfolioLanguage } from "../portfolioCopy";
import { coverLetterCopy } from "./copy";
import "./printCoverLetter.css";

export function PrintCoverLetter({ profile, language, letter }: {
  profile: Profile;
  language: PortfolioLanguage;
  letter: string;
}) {
  return (
    <article className="resume-print cover-letter-print">
      <PrintIdentity profile={profile} portfolioLabel={portfolioCopy[language].portfolioLink} language={language} />
      <section>
        <h2>{coverLetterCopy[language].letter}</h2>
        {letter.split(/\r?\n(?:[ \t]*\r?\n)+/).map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </section>
    </article>
  );
}

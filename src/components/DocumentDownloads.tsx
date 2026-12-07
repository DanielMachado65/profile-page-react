import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, FileDown } from "lucide-react";
import { portfolioCopy, portfolioLocales, type PortfolioLanguage } from "../portfolioCopy";
import { portfolioBasePath } from "../portfolioLanguage";
import { targetedResumes, type ResumeVariant } from "../resumeVariants";

const optionClass = "block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-zinc-800 outline-none hover:bg-blue-50 focus-visible:bg-blue-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-700";

export function DocumentDownloads({ language, onResumeExport }: {
  language: PortfolioLanguage;
  onResumeExport: (variant: ResumeVariant) => void;
}) {
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const copy = portfolioCopy[language];
  const { resumeDocxFile, coverLetterPdfFile, coverLetterDocxFile } = portfolioLocales[language];
  const downloadPath = `${portfolioBasePath}downloads/`;

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsidePointer(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [isOpen]);

  function closeAndRestoreFocus() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  function exportResume(variant: ResumeVariant) {
    closeAndRestoreFocus();
    onResumeExport(variant);
  }

  return (
    <div
      ref={containerRef}
      className="relative mt-4 w-fit"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.stopPropagation();
          closeAndRestoreFocus();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <FileDown aria-hidden="true" className="h-4 w-4 shrink-0" />
        {copy.downloadDocuments}
        <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <div
        id={menuId}
        hidden={!isOpen}
        className="absolute left-0 top-full z-20 mt-1.5 w-64 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-lg"
      >
        <div role="group" aria-labelledby={`${menuId}-resume`}>
          <p id={`${menuId}-resume`} className="px-3 pt-2 pb-1 text-xs font-semibold text-zinc-500">{copy.resume}</p>
          <button
            type="button"
            className={optionClass}
            onClick={() => exportResume("base")}
          >
            {copy.exportPdf} (PDF)
          </button>
          {language === "en" && targetedResumes.map(({ id, label }) => (
            <button key={id} type="button" className={optionClass} onClick={() => exportResume(id)}>
              {label} (PDF)
            </button>
          ))}
          <a
            href={downloadPath + resumeDocxFile}
            download={resumeDocxFile}
            aria-label={`${copy.downloadResumeDocx} (.docx)`}
            className={optionClass}
            onClick={closeAndRestoreFocus}
          >
            Word (.docx)
          </a>
        </div>

        <div role="group" aria-labelledby={`${menuId}-cover-letter`} className="mt-1 border-t border-zinc-200 pt-1">
          <p id={`${menuId}-cover-letter`} className="px-3 pt-2 pb-1 text-xs font-semibold text-zinc-500">{copy.coverLetter}</p>
          <a
            href={downloadPath + coverLetterPdfFile}
            download={coverLetterPdfFile}
            aria-label={`${copy.coverLetter} (PDF)`}
            className={optionClass}
            onClick={closeAndRestoreFocus}
          >
            PDF
          </a>
          <a
            href={downloadPath + coverLetterDocxFile}
            download={coverLetterDocxFile}
            aria-label={`${copy.downloadCoverLetterDocx} (.docx)`}
            className={optionClass}
            onClick={closeAndRestoreFocus}
          >
            Word (.docx)
          </a>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { portfolioLocales, type PortfolioLanguage } from "./portfolioCopy";

const languageStorageKey = "portfolio-language";

export const portfolioBasePath = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/`;

function getInitialLanguage(): PortfolioLanguage {
  const requested = new URLSearchParams(window.location.search).get("lang");
  if (requested === "pt" || requested === "en") return requested;

  try {
    return window.localStorage.getItem(languageStorageKey) === "en" ? "en" : "pt";
  } catch {
    return "pt";
  }
}

export function usePortfolioLanguage() {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = portfolioLocales[language].tag;
  }, [language]);

  function changeLanguage(next: PortfolioLanguage) {
    if (next === language) return;
    setLanguage(next);

    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(window.history.state, "", url);

    try {
      window.localStorage.setItem(languageStorageKey, next);
    } catch {
      // The current URL keeps the selection when storage is unavailable.
    }
  }

  return { language, changeLanguage };
}

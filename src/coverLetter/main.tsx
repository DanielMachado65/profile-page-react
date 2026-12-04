import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import { CoverLetterPage } from "./CoverLetterPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CoverLetterPage />
  </StrictMode>,
);

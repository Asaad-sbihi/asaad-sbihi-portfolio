"use client";

import { LANGS, useLang } from "@/context/LangContext";

export default function LangSwitch() {
  const { lang, setLang, ui } = useLang();

  return (
    <div className="lang" role="group" aria-label={ui.language}>
      {LANGS.map((l) => (
        <button key={l} type="button" lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

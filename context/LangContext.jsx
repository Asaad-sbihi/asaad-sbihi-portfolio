"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import * as CONTENT from "@/lib/content";

const LangContext = createContext(null);
const STORAGE_KEY = "lang";

export const LANGS = ["fr", "en"];

/** Replaces every { fr, en } pair in the content with the chosen language. */
function localize(node, lang) {
  if (Array.isArray(node)) return node.map((n) => localize(n, lang));
  if (node && typeof node === "object") {
    if ("fr" in node && "en" in node) return localize(node[lang], lang);
    return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, localize(v, lang)]));
  }
  return node;
}

const BY_LANG = {
  fr: localize({ ...CONTENT }, "fr"),
  en: localize({ ...CONTENT }, "en"),
};

/** French is the default; the visitor's choice is remembered in their browser. */
export function LangProvider({ children }) {
  const [lang, setLangState] = useState("fr");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (LANGS.includes(saved)) setLangState(saved);
    } catch {
      /* storage blocked: stay on French */
    }
  }, []);

  useEffect(() => {
    const { SITE } = BY_LANG[lang];
    document.documentElement.lang = lang;
    document.title = `${SITE.name} — ${SITE.role}`;
  }, [lang]);

  const value = useMemo(() => {
    const setLang = (next) => {
      setLangState(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* storage blocked: the choice lasts for this visit only */
      }
    };
    return { lang, setLang, c: BY_LANG[lang], ui: BY_LANG[lang].UI };
  }, [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

/** const { c, ui, lang, setLang } = useLang(); — c.PROJECTS, c.JOBS… in the current language. */
export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}

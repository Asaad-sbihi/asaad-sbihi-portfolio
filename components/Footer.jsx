"use client";

import { useLang } from "@/context/LangContext";

export default function Footer() {
  const { c, ui } = useLang();

  return (
    <footer className="foot">
      <span>© {new Date().getFullYear()} {c.SITE.name}</span>
      <span>{ui.footer}</span>
    </footer>
  );
}

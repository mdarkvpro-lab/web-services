"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANGS, LANG_LABEL, type Lang } from "@/i18n/dict";

export function LangSwitch({ lang }: { lang: Lang }) {
  const path = usePathname() ?? `/${lang}`;
  const rest = path.replace(/^\/(fr|ar|en)(?=\/|$)/, "");
  return (
    <div className="lang" role="navigation" aria-label="Langue">
      {LANGS.map((l) => (
        <Link key={l} href={`/${l}${rest}`} lang={l} aria-current={l === lang ? "true" : undefined} className={l === lang ? "on" : ""}>{LANG_LABEL[l]}</Link>
      ))}
    </div>
  );
}

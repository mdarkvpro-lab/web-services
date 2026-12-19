import Link from "next/link";
import { BRAND, CONTACT_WHATSAPP } from "@/lib/sites";
import { DICT, type Lang } from "@/i18n/dict";
import { LangSwitch } from "./LangSwitch";

export function Header({ lang }: { lang: Lang }) {
  const t = DICT[lang].nav;
  return (
    <nav className="top">
      <Link className="logo" href={`/${lang}`}>{BRAND}</Link>
      <div className="links">
        <Link href={`/${lang}#models`}>{t.models}</Link>
        <Link href={`/${lang}#khdma`}>{t.work}</Link>
        <Link href={`/${lang}/about`}>{t.about}</Link>
        <a href={`https://wa.me/${CONTACT_WHATSAPP}`}>{t.contact}</a>
      </div>
      <div className="right"><LangSwitch lang={lang} /><Link className="btn w" href={`/${lang}#models`}>{t.start}</Link></div>
    </nav>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const t = DICT[lang];
  return (
    <footer className="foot">
      <div className="links">
        <Link href={`/${lang}`}>{BRAND}</Link>
        <Link href={`/${lang}#models`}>{t.nav.models}</Link>
        <Link href={`/${lang}#khdma`}>{t.nav.work}</Link>
        <Link href={`/${lang}/about`}>{t.nav.about}</Link>
        <a href={`https://wa.me/${CONTACT_WHATSAPP}`}>{t.nav.contact}</a>
      </div>
      <LangSwitch lang={lang} />
      <p>© 2026 {BRAND}. {t.footer.rights}</p>
    </footer>
  );
}

import { BADGES } from "@/lib/badges";
import { DICT, type Lang } from "@/i18n/dict";

export function Badges({ lang }: { lang: Lang }) {
  const t = DICT[lang].badges;
  const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString(lang === "ar" ? "ar-MA" : lang === "fr" ? "fr-FR" : "en-US", { timeZone: "UTC", year: "numeric", month: "short" });
  return (
    <section className="s" id="badges">
      <h2>{t.title}</h2>
      <p className="sub">{t.sub}</p>
      <div className="badges">
        {BADGES.map((b) => (
          <a key={b.title} className="badge" href={b.verifyUrl} target="_blank" rel="noopener noreferrer">
            <img src={b.image} alt={b.title} width={1200} height={818} loading="lazy" />
            <b>{b.title}</b>
            <span>Anthropic · Claude Academy · {fmt(b.issued)}</span>
            <em>{t.verify}</em>
          </a>
        ))}
      </div>
    </section>
  );
}

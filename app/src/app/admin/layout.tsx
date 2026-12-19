import type { Metadata } from "next";
import Link from "next/link";
import "../[lang]/home.css";
import "./admin.css";
import { BRAND } from "@/lib/sites";

export const metadata: Metadata = { title: `Admin · ${BRAND}`, robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="hm adm" lang="fr">
      <div className="in">
        <nav className="top"><Link className="logo" href="/admin">{BRAND} <span className="pill">admin</span></Link>
          <div className="right"><Link className="btn ghost" href="/fr">Voir le site</Link></div></nav>
        {children}
      </div>
    </div>
  );
}

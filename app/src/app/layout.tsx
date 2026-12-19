import type { Metadata } from "next";
import "./globals.css";
import { BRAND } from "@/lib/sites";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL ?? "https://web-services-ma.netlify.app"),
  title: `${BRAND}: site dyalek wajed f 48 sa3a`,
  description: "Khtar model, goul lina 3la l-business dyalek, w nbniw lik site professionnel.",
  openGraph: { title: BRAND, description: "Site dyalek wajed f 48 sa3a.", images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: BRAND, images: ["/og.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fr"><body>{children}</body></html>;
}

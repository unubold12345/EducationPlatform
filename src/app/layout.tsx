import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { MainNavigation } from "@/components/main-navigation";
import { AccountLink } from "@/components/account-link";
import { BackGuardRoot } from "@/modules/exams/back-guard";
import "./globals.css";
import "./theme.css";
import "./footer-compact.css";
import "./design-2026.css";

// Geist and Geist Mono (Vercel's type, 2026-12-10 dark redesign). Mongolian Ө and Ү live in the cyrillic-ext subset,
// so both Cyrillic subsets are required; both families draw them.
const uiFont = Geist({ subsets: ["latin", "cyrillic", "cyrillic-ext"], variable: "--font-ui", display: "swap" });
const codeFont = Geist_Mono({ subsets: ["latin", "cyrillic", "cyrillic-ext"], variable: "--font-code", display: "swap" });

const themeScript = `(function(){var t;try{t=localStorage.getItem('education-theme')}catch{}document.documentElement.dataset.theme=t==='light'?'light':'dark';var a;try{a=localStorage.getItem('education-account')}catch{}document.documentElement.dataset.account=a==='member'?'member':'guest';var r;try{r=localStorage.getItem('education-workspace-rail')}catch{}if(r==='collapsed')document.documentElement.dataset.wsRail='collapsed';var w,p;try{w=localStorage.getItem('education-word-catch');p=localStorage.getItem('education-word-catch-pos')}catch{}if(w==='off')document.documentElement.dataset.wordKey='off';var m=/^(0(?:\\.\\d+)?|1(?:\\.0+)?),(0(?:\\.\\d+)?|1(?:\\.0+)?)$/.exec(p||'');if(m){document.documentElement.style.setProperty('--wc-x',m[1]);document.documentElement.style.setProperty('--wc-y',m[2])}})()`;

export const metadata: Metadata = {
  title: { default: "Edulab — Суралцах дараагийн алхам", template: "%s | Edulab" },
  description: "SAT, IELTS, TOEFL, ЭЕШ, JLPT, HSK, TOPIK mock шалгалт, цаггүй дадлага, AI туслах, ярих, бичих, сонсох Workshop — нэг Workspace-д.",
  robots: { index: false, follow: false },
  // The mark is ink on a transparent ground, so each browser theme gets the colourway it can show.
  icons: { icon: [
    { url: "/brand/edulab-icon-light.png", type: "image/png", media: "(prefers-color-scheme: light)" },
    { url: "/brand/edulab-icon-dark.png", type: "image/png", media: "(prefers-color-scheme: dark)" },
  ] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="mn" className={`${uiFont.variable} ${codeFont.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body>
    <a className="skip-link" href="#main">Үндсэн агуулга руу</a>
    <header className="site-header"><div className="header-inner">
      <Link href="/" className="brand" aria-label="Edulab нүүр хуудас"><span className="brand-mark" aria-hidden="true" /><span className="brand-word">{site.name}</span></Link>
      <MainNavigation />
      <div className="header-actions"><ThemeToggle /><AccountLink /></div>
    </div></header>
    <main id="main">{children}</main>
    {/* Loads the Back guard of timed sittings before the router starts (back-guard.tsx). */}
    <BackGuardRoot />
    <footer className="site-footer"><div className="footer-inner">
      <div className="footer-brand-block"><Link href="/" className="footer-brand">Edulab<span>·</span></Link></div>
      <div className="footer-links" role="navigation" aria-label="Хөлийн цэс"><Link href="/#programs">Хөтөлбөрийн сан</Link><Link href="/exams">Шалгалтын сан</Link><Link href="/workspace/workshop">Workshop</Link><Link href="/workspace">Workspace</Link><Link href="/terms">Ашиглах нөхцөл</Link></div>
    </div></footer>
  </body></html>;
}




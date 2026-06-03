import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";

export function Navbar() {
  const { t, lang, setLang } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-lg border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#top" className="font-display text-2xl text-primary tracking-widest text-glow">
          DOCINHO
        </a>
        <ul className="hidden md:flex items-center gap-10 text-sm uppercase tracking-[0.2em] text-muted-foreground">
          <li><a href="#portfolio" className="hover:text-primary transition-colors">{t.nav.portfolio}</a></li>
          <li><a href="#services" className="hover:text-primary transition-colors">{t.nav.services}</a></li>
          <li><a href="#contact" className="hover:text-primary transition-colors">{t.nav.contact}</a></li>
        </ul>
        <div className="flex items-center gap-1 rounded-full border border-border bg-card/60 p-1 text-xs">
          <button
            onClick={() => setLang("en")}
            className={`px-3 py-1 rounded-full transition-all ${lang === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >EN</button>
          <button
            onClick={() => setLang("pt")}
            className={`px-3 py-1 rounded-full transition-all ${lang === "pt" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >PT</button>
        </div>
      </nav>
    </header>
  );
}

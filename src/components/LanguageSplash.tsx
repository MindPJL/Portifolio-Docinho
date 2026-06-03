import { useEffect, useState } from "react";
import { useI18n, type Lang } from "@/lib/i18n";

export function LanguageSplash() {
  const { setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const chosen = localStorage.getItem("docinho-lang-chosen");
    if (!chosen) setOpen(true);
  }, []);

  const choose = (l: Lang) => {
    setLang(l);
    if (typeof window !== "undefined") localStorage.setItem("docinho-lang-chosen", "1");
    setClosing(true);
    setTimeout(() => setOpen(false), 400);
  };

  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-400 ${
        closing ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
      <div className="relative flex flex-col items-center gap-10 px-6 text-center">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-3">Welcome / Bem-vindo</p>
          <h1 className="text-6xl md:text-8xl font-display text-glow text-foreground">DOCINHO</h1>
        </div>
        <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
          Choose your language · Escolha seu idioma
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => choose("en")}
            className="group flex items-center gap-3 rounded-md border border-border bg-card px-8 py-4 text-foreground transition-all hover:border-primary hover:shadow-glow hover:-translate-y-0.5"
          >
            <span className="text-2xl">🇺🇸</span>
            <span className="font-display text-2xl tracking-wider">English</span>
          </button>
          <button
            onClick={() => choose("pt")}
            className="group flex items-center gap-3 rounded-md border border-border bg-card px-8 py-4 text-foreground transition-all hover:border-primary hover:shadow-glow hover:-translate-y-0.5"
          >
            <span className="text-2xl">🇧🇷</span>
            <span className="font-display text-2xl tracking-wider">Português</span>
          </button>
        </div>
      </div>
    </div>
  );
}

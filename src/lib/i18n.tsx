import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type Lang = "en" | "pt";

const dict = {
  en: {
    chooseLang: "Choose your language",
    enter: "Enter",
    nav: { portfolio: "Portfolio", services: "Services", contact: "Contact" },
    hero: {
      tag: "MMV Editor & Motion Designer",
      title1: "Turning",
      title2: "Ideas",
      title3: "into Motion",
      desc: "Specializing in MMVs and motion graphics for the Geek Rap scene, creating unique visuals that enhance every story.",
      cta1: "See Portfolio",
      cta2: "Get in Touch",
    },
    portfolio: { kicker: "Portfolio", title: "Recent Works", more: "See more on YouTube →" },
    services: {
      kicker: "Services",
      title: "What I do",
      items: [
        { t: "MMV Editing", d: "Manga Music Videos with perfect sync, cinematic composition and visual storytelling." },
        { t: "Motion Design", d: "High-impact animations and motion graphics. Intros, transitions and visual effects that catch the eye." },
        { t: "Geek Creator Edits", d: "Professional edits focused on Geek Rap. Lyric videos, visualizers and YouTube-ready content." },
      ],
    },
    contact: {
      kicker: "Contact",
      title: "Let's create together",
      desc: "Got a project in mind? Reach me on Discord and let's make it happen.",
      discord: "Discord",
      copy: "Copy",
      copied: "Copied!",
    },
    footer: "All rights reserved.",
  },
  pt: {
    chooseLang: "Escolha seu idioma",
    enter: "Entrar",
    nav: { portfolio: "Portfólio", services: "Serviços", contact: "Contato" },
    hero: {
      tag: "Editor de MMV & Motion Designer",
      title1: "Transformando",
      title2: "Ideias",
      title3: "em Movimento",
      desc: "Especialista em MMVs e motion graphics para o universo Geek Rap, criando visuais únicos que amplificam cada narrativa.",
      cta1: "Ver Portfólio",
      cta2: "Entrar em Contato",
    },
    portfolio: { kicker: "Portfólio", title: "Trabalhos Recentes", more: "Ver mais no YouTube →" },
    services: {
      kicker: "Serviços",
      title: "O que eu faço",
      items: [
        { t: "Edição de MMV", d: "Manga Music Videos com sincronia perfeita, composição cinematográfica e storytelling visual." },
        { t: "Motion Design", d: "Animações e motion graphics de alto impacto. Intros, transições e efeitos que capturam a atenção." },
        { t: "Edição para Criadores Geek", d: "Edição profissional focada no nicho Geek Rap. Lyric videos, visualizers e conteúdo para YouTube." },
      ],
    },
    contact: {
      kicker: "Contato",
      title: "Vamos criar juntos",
      desc: "Tem um projeto em mente? Me chama no Discord e bora fazer acontecer.",
      discord: "Discord",
      copy: "Copiar",
      copied: "Copiado!",
    },
    footer: "Todos os direitos reservados.",
  },
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: typeof dict.en };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem("docinho-lang") as Lang | null) : null;
    if (saved === "en" || saved === "pt") setLangState(saved);
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("docinho-lang", l);
  };
  return <I18nContext.Provider value={{ lang, setLang, t: dict[lang] }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}

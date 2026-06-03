import heroBg from "@/assets/hero-bg.jpg";
import { useI18n } from "@/lib/i18n";

export function Hero() {
  const { t } = useI18n();
  return (
    <section id="top" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        width={1920}
        height={1280}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background" />
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-float" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-float delay-500" />
      </div>
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <p className="mb-6 text-xs sm:text-sm uppercase tracking-[0.4em] text-primary animate-fade-up">
          {t.hero.tag}
        </p>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl leading-[0.95] text-foreground animate-fade-up delay-100">
          <span className="text-glow">{t.hero.title1}</span>
          <br />
          <span className="bg-gradient-primary bg-clip-text text-transparent">
            {t.hero.title2}
          </span>{" "}
          <span className="text-glow">{t.hero.title3}</span>
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-base sm:text-lg text-muted-foreground animate-fade-up delay-300">
          {t.hero.desc}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-500">
          <a
            href="#portfolio"
            className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 font-display text-lg tracking-wider text-primary-foreground shadow-glow transition-all hover:-translate-y-1 hover:bg-[#A855F7] hover:shadow-glow-soft"
          >
            {t.hero.cta1}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md border border-border bg-card/60 px-8 py-4 font-display text-lg tracking-wider text-foreground backdrop-blur transition-all hover:border-accent hover:-translate-y-1 hover:text-accent"
          >
            {t.hero.cta2}
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="h-10 w-6 rounded-full border-2 border-primary/60 flex items-start justify-center p-1.5">
          <div className="h-2 w-1 rounded-full bg-primary animate-bounce" />
        </div>
      </div>
    </section>
  );
}

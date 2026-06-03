import { useI18n } from "@/lib/i18n";
import { useReveal } from "@/hooks/use-reveal";

const videos = [
  { id: "wsyox7sjQ2k", title: "MMV Edit — Vol. 01" },
  { id: "4--lwhIF1aU", title: "MMV Edit — Vol. 02" },
  { id: "9tqbbnb-Wn0", title: "Commission — Memories" },
];

function VideoCard({ v, i }: { v: { id: string; title: string }; i: number }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className="reveal group relative overflow-hidden rounded-lg border border-border bg-card card-hover"
      style={{ transitionDelay: `${i * 120}ms` }}
    >
      <div className="aspect-video">
        <iframe
          src={`https://www.youtube.com/embed/${v.id}`}
          title={v.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl tracking-wider text-foreground group-hover:text-accent transition-colors">
          {v.title}
        </h3>
      </div>
    </div>
  );
}

export function Portfolio() {
  const { t } = useI18n();
  const headRef = useReveal();
  return (
    <section id="portfolio" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div ref={headRef} className="reveal mb-16 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.4em] text-primary">{t.portfolio.kicker}</p>
          <h2 className="font-display text-4xl sm:text-6xl text-foreground">{t.portfolio.title}</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((v, i) => (
            <VideoCard key={v.id} v={v} i={i} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <a
            href="https://youtube.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-block font-display text-lg tracking-widest text-primary hover:text-accent transition-all"
          >
            {t.portfolio.more}
          </a>
        </div>
      </div>
    </section>
  );
}

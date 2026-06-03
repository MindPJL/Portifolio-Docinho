import { Film, Sparkles, Youtube } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useReveal } from "@/hooks/use-reveal";

const icons = [Film, Sparkles, Youtube];

function ServiceCard({ item, i }: { item: { t: string; d: string }; i: number }) {
  const ref = useReveal();
  const Icon = icons[i];
  return (
    <div
      ref={ref}
      className="reveal group relative rounded-lg border border-border bg-card p-8 card-hover"
      style={{ transitionDelay: `${i * 120}ms` }}
    >
      <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="font-display text-2xl tracking-wider text-foreground mb-3 group-hover:text-accent transition-colors">
        {item.t}
      </h3>
      <p className="text-muted-foreground leading-relaxed">{item.d}</p>
    </div>
  );
}

export function Services() {
  const { t } = useI18n();
  const headRef = useReveal();
  return (
    <section id="services" className="relative py-32 px-6 bg-secondary/40">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="relative mx-auto max-w-7xl">
        <div ref={headRef} className="reveal mb-16 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.4em] text-primary">{t.services.kicker}</p>
          <h2 className="font-display text-4xl sm:text-6xl text-foreground">{t.services.title}</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {t.services.items.map((item, i) => (
            <ServiceCard key={i} item={item} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

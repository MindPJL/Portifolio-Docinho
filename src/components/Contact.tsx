import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useReveal } from "@/hooks/use-reveal";


const DISCORD = "docinho1679";

export function Contact() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const ref = useReveal();

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(DISCORD);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section id="contact" className="relative py-32 px-6">
      <div ref={ref} className="reveal mx-auto max-w-3xl text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.4em] text-primary">{t.contact.kicker}</p>
        <h2 className="font-display text-4xl sm:text-6xl text-foreground mb-6">{t.contact.title}</h2>
        <p className="text-lg text-muted-foreground mb-12">{t.contact.desc}</p>
        <div className="mx-auto max-w-md rounded-xl border border-border bg-card p-8 shadow-glow-soft animate-pulse-glow">

          <div className="flex items-center justify-center gap-3 mb-4">
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-primary" fill="currentColor" aria-hidden>
              <path d="M20.317 4.369A19.79 19.79 0 0 0 16.558 3a.07.07 0 0 0-.073.035c-.21.375-.444.864-.608 1.249a18.27 18.27 0 0 0-5.487 0 12.51 12.51 0 0 0-.617-1.249.07.07 0 0 0-.073-.035c-1.297.224-2.55.61-3.76 1.369a.064.064 0 0 0-.03.027C2.533 8.046 1.83 11.605 2.175 15.12a.08.08 0 0 0 .031.054 19.9 19.9 0 0 0 5.993 3.03.07.07 0 0 0 .076-.027 14.2 14.2 0 0 0 1.226-1.994.07.07 0 0 0-.038-.097 13.1 13.1 0 0 1-1.872-.892.07.07 0 0 1-.007-.117c.126-.094.252-.192.372-.291a.07.07 0 0 1 .07-.01c3.927 1.793 8.18 1.793 12.061 0a.07.07 0 0 1 .071.009c.12.099.246.198.373.292a.07.07 0 0 1-.006.117 12.3 12.3 0 0 1-1.873.891.07.07 0 0 0-.037.098c.36.698.772 1.362 1.225 1.993a.07.07 0 0 0 .076.028 19.84 19.84 0 0 0 6.002-3.03.07.07 0 0 0 .031-.053c.5-4.063-.838-7.59-3.548-10.725a.06.06 0 0 0-.03-.028zM8.02 13.075c-1.182 0-2.156-1.085-2.156-2.418 0-1.334.955-2.419 2.156-2.419 1.21 0 2.176 1.094 2.157 2.419 0 1.333-.955 2.418-2.157 2.418zm7.974 0c-1.182 0-2.157-1.085-2.157-2.418 0-1.334.955-2.419 2.157-2.419 1.21 0 2.176 1.094 2.157 2.419 0 1.333-.946 2.418-2.157 2.418z"/>
            </svg>
            <span className="text-sm uppercase tracking-[0.3em] text-muted-foreground">{t.contact.discord}</span>
          </div>
          <div className="font-display text-3xl sm:text-4xl text-primary text-glow mb-6 break-all">
            {DISCORD}
          </div>
          <button
            onClick={onCopy}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-display tracking-wider text-primary-foreground transition-all hover:bg-[#A855F7] hover:shadow-glow hover:-translate-y-0.5"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? t.contact.copied : t.contact.copy}
          </button>
        </div>
      </div>
    </section>
  );
}

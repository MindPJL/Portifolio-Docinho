import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-border py-10 px-6">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <span className="font-display text-xl tracking-widest text-primary">DOCINHO</span>
        <span>© {new Date().getFullYear()} Docinho. {t.footer}</span>
      </div>
    </footer>
  );
}

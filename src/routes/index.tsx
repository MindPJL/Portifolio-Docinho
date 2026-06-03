import { createFileRoute } from "@tanstack/react-router";
import { I18nProvider } from "@/lib/i18n";
import { LanguageSplash } from "@/components/LanguageSplash";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Portfolio } from "@/components/Portfolio";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Docinho — MMV Editor & Motion Designer" },
      { name: "description", content: "Portfolio of Docinho — MMV editor and motion designer specialized in cinematic edits for the Geek Rap universe." },
      { property: "og:title", content: "Docinho — MMV Editor & Motion Designer" },
      { property: "og:description", content: "Cinematic MMVs, motion graphics and edits for creators." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <I18nProvider>
      <LanguageSplash />
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <Services />
        <Contact />
      </main>
      <Footer />
    </I18nProvider>
  );
}

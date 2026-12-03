import { Link } from "react-router";
import { FadeIn } from "@/components/FadeIn";
import { Footer } from "@/components/Footer";
import { Navbar, navLinks } from "@/components/Navbar";
import { ArrowRight } from "lucide-react";
import { assetUrl } from "@/lib/assets";
import { socialLinks, whatsappLink } from "@/lib/site";

/** One card per menu section — same list as the burger menu, nothing missing. */
const cardImages: Record<string, string> = {
  "/about": assetUrl("images/cards/about.jpg"),
  "/order": assetUrl("images/cards/order.jpg"),
  "/gallery": assetUrl("images/cards/gallery.jpg"),
  "/advertising": assetUrl("images/advertising/card-collaboration.jpg"),
  "/exhibitions": assetUrl("images/exhibitions/hero-room.jpg"),
  "/studio": assetUrl("images/cards/studio.jpg"),
  "/events": assetUrl("images/events/card-live-painting.jpg"),
  "/installations": assetUrl("images/installations/hero-mural.jpg"),
  "/posters": assetUrl("images/posters/umay/version-1.jpg"),
  "/press": assetUrl("images/cards/press.jpg"),
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* The page title for search engines and screen readers; the visual
          hierarchy starts with the section cards below. */}
      <h1 className="sr-only">
        Assolyaa — картины на ковре ручной работы, Асель Сабыржанқызы
      </h1>

      {/* ─── Section cards ─── */}
      <section className="px-6 pt-28 pb-14 md:pb-20 lg:px-12 lg:pt-32">
        <div className="mx-auto max-w-[1400px]">
          {/* Profiles sit right above the cards */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-b border-border/50 pb-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-[11px] uppercase tracking-[0.15em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
              >
                {social.label}
              </a>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
            {navLinks
              // Contacts sit in the menu, and «Главное» is this very page, so
              // neither gets its own card.
              .filter((card) => card.path !== "/contact" && card.path !== "/")
              .map((card, i) => (
              <FadeIn key={card.path} delay={i * 0.06}>
                <Link to={card.path} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-parchment">
                    <img
                      src={cardImages[card.path]}
                      alt={card.label}
                      loading={i < 4 ? "eager" : "lazy"}
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                    />
                    {/* Shadow gradient at bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
                    {/* Label and arrow */}
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:gap-4 md:p-6">
                      <h3 className="font-serif text-lg font-light leading-tight text-ivory md:text-2xl">
                        {card.label}
                      </h3>
                      <span className="mb-1 hidden size-9 shrink-0 items-center justify-center rounded-full border border-ivory/50 text-ivory transition-colors duration-300 group-hover:border-ivory group-hover:bg-ivory group-hover:text-foreground sm:flex">
                        <ArrowRight className="size-3.5" strokeWidth={1.25} />
                      </span>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Contacts Block ─── */}
      <section className="border-t border-border/50 px-6 py-14 md:py-24 lg:px-12">
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Контакты
            </p>
            <h2 className="mt-6 font-serif text-3xl font-light text-foreground md:text-5xl">
              Свяжитесь с нами
            </h2>
            <div className="mt-12 space-y-6">
              <a
                href="tel:+77770011686"
                className="block font-serif text-xl font-light text-foreground transition-opacity hover:opacity-60"
              >
                +7 777 001 1686
              </a>
              <div className="flex items-center justify-center gap-6">
                <a
                  href={whatsappLink("Здравствуйте! Хочу узнать о заказе картины.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  WhatsApp
                </a>
                <a
                  href="https://t.me/nurda_project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  Telegram
                </a>
              </div>
              <a
                href="mailto:nurdaulet.bekzhan@gmail.com"
                className="block font-sans text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                nurdaulet.bekzhan@gmail.com
              </a>
              <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                050000, Казахстан, г. Алматы, пр. Аль-Фараби 21
                <br />
                Блок 9, офис 1256 — «Assolyaa Arts Center»
                <br />
                Ежедневно, 10:00–20:00
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <Footer />
    </div>
  );
}

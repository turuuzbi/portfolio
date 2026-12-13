import type { CSSProperties } from "react";
import { site } from "@/data/site";
import { ui } from "@/data/ui";
import { tr, type Lang } from "@/lib/i18n";
import { PixelIcon } from "@/components/ui/PixelIcon";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/**
 * Menu-screen hero: color-shifting sky, slow rays, a wavy swinging title and
 * a tilted menu. All motion stops under prefers-reduced-motion.
 */
export function Hero({ lang }: { lang: Lang }) {
  const t = ui.hero;
  const newTab = tr(ui.projects.opensInNewTab, lang);
  const menu = [
    { href: "#work", label: tr(t.ctaWork, lang) },
    { href: "#contact", label: tr(t.ctaContact, lang) },
    { href: site.links.hire, label: tr(t.ctaHire, lang), external: true },
  ];

  return (
    <section
      id="top"
      data-accent="pink"
      aria-labelledby="hero-title"
      className="hm-hero relative isolate flex min-h-[calc(88svh-3.5rem)] flex-col overflow-hidden"
    >
      <div aria-hidden className="hm-sky -z-20" />
      <div aria-hidden className="hm-rays -z-10" />
      <div aria-hidden className="hm-shade -z-10" />

      <div className="container-page grid flex-1 content-center gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center">
        <div>
          <p className="hm-tilt mb-6 inline-flex w-fit bg-bg px-3 py-1 font-pixel text-xs uppercase tracking-[0.3em] text-fg sm:text-sm">
            <span lang="mn" className="mr-3 font-mono normal-case tracking-normal text-pink">
              {site.nameNative}
            </span>
            {tr(site.role, lang)}
            <span aria-hidden className="mx-3 text-pink">
              {"//"}
            </span>
            {tr(site.location, lang)}
          </p>

          <h1 id="hero-title" className="hm-swing w-fit">
            <span className="sr-only">{site.name}</span>
            <span
              aria-hidden
              className="hm-title block text-[clamp(4.5rem,22vw,12rem)] leading-[0.9] lg:text-[clamp(4.5rem,12vw,12rem)]"
            >
              {Array.from(site.name).map((ch, i) => (
                <span key={i} className="hm-letter" style={vars({ "--i": i })}>
                  {ch}
                </span>
              ))}
            </span>
          </h1>

          <p className="hm-tilt-r mt-8 w-fit bg-pink px-3 py-1.5 font-pixel text-lg uppercase text-bg sm:text-2xl">
            {tr(t.tagline, lang)}
          </p>

          <p className="mt-6 max-w-xl border-l-(length:--bw-thick) border-pink bg-bg/85 px-4 py-3 text-sm text-fg sm:text-base">
            {tr(t.intro, lang)}
          </p>
        </div>

        <nav aria-label={tr(t.menuLabel, lang)} className="lg:justify-self-end">
          <ul className="flex flex-col gap-3">
            {menu.map((item, i) => (
              <li key={item.href} className="hm-menu-item" style={vars({ "--i": i })}>
                <a
                  href={item.href}
                  className="hm-menu-link inline-flex items-center gap-3 font-pixel text-2xl uppercase sm:text-3xl"
                  {...(item.external && { target: "_blank", rel: "noopener noreferrer" })}
                >
                  <span aria-hidden className="hm-menu-arrow">
                    <PixelIcon name="play" className="h-3 w-auto" />
                  </span>
                  {item.label}
                  {item.external && (
                    <>
                      <PixelIcon name="arrowUpRight" className="h-3 w-auto" />
                      <span className="sr-only"> {newTab}</span>
                    </>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p
        aria-hidden
        className="blink container-page pb-6 text-right font-pixel text-xs uppercase tracking-[0.4em] text-fg"
      >
        ▶ {tr(t.pressStart, lang)}
      </p>
    </section>
  );
}

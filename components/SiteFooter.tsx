import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/content";

const explore = [
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "Experiences", href: "/experiences" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/post" },
  { label: "Reviews", href: "/reviews" },
];

const practical = [
  { label: "Location", href: "/location" },
  { label: "Policies", href: "/policies" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Book directly", href: "/contact" },
];

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-forest text-paper">
      <div className="shell pt-20 pb-8 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6" data-reveal>
            <div className="flex items-center gap-3">
              <span className="eyebrow text-paper/80">Jade River Resort by</span>
              {/* 01 Principal: Bronze-Gold (#B08A57) on Warm Forest */}
              <Image
                src="/images/jade/logo-defoy-bronze.png"
                alt="Defoy"
                title="Defoy"
                width={480}
                height={430}
                className="h-8 w-auto -translate-y-1 md:h-9"
              />
            </div>
            <p className="mt-6 max-w-[20ch] font-display text-[clamp(2rem,3.9vw,3.7rem)] leading-[1.04] tracking-[-0.015em]">
              Life, slowed by the <em>river.</em>
            </p>
            <p className="mt-8 max-w-sm font-mono text-[11px] uppercase leading-[2.1] tracking-[0.16em] text-paper/65">
              {site.address}
              <br />
              {site.coords}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 md:col-span-4 md:col-start-8" data-reveal="zoom" style={{ ["--reveal-delay" as string]: "90ms" }}>
            <nav aria-label="Explore">
              <p className="eyebrow mb-6 text-paper/65">Explore</p>
              <ul className="space-y-3.5">
                {explore.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="link-line text-[0.95rem] text-paper/70 transition-colors hover:text-paper"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Practical">
              <p className="eyebrow mb-6 text-paper/65">Practical</p>
              <ul className="space-y-3.5">
                {practical.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="link-line text-[0.95rem] text-paper/70 transition-colors hover:text-paper"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="md:col-span-2" data-reveal="zoom" style={{ ["--reveal-delay" as string]: "160ms" }}>
            <div className="eyebrow mb-6 text-paper/65">Direct</div>
            <ul className="space-y-6">
              <li>
                <a
                  href={site.phoneHref}
                  className="link-line text-[0.95rem] text-paper/75 hover:text-paper"
                >
                  {site.phone}
                </a>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-paper/65">
                  Phone &amp; WhatsApp
                </p>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="link-line text-[0.95rem] text-paper/75 hover:text-paper"
                >
                  {site.email}
                </a>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-paper/65">
                  Direct enquiries
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-line-light pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/65 sm:flex-row sm:items-center sm:justify-between" data-reveal="fade">
          <p>© {new Date().getFullYear()} Defoy Hotels &amp; Resorts. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <Link href="/policies" className="hover:text-paper/70">
              Cancellation &amp; stay
            </Link>
            <span>Direct booking only — no OTAs</span>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden"
        style={{ marginBottom: "-0.16em" }}
      >
        <p
          className="whitespace-nowrap text-center font-serif text-[clamp(5rem,18.5vw,19rem)] leading-[0.95] tracking-[-0.02em]"
          style={{ color: "transparent", WebkitTextStroke: "1px rgba(243,240,232,0.22)" }}
        >
          Jade River
        </p>
      </div>
    </footer>
  );
}

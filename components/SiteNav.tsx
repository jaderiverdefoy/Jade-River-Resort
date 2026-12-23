"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { nav, site } from "@/lib/content";
import { cn } from "@/lib/utils";

const EASE = [0.76, 0, 0.24, 1] as const;

export default function SiteNav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false); // kept for type compat; never hidden
  const [atTop, setAtTop] = useState(true);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setAtTop(y < 24);
    if (open) return;
    // Navbar stays visible at all times; only its background changes.
  });

  useEffect(() => {
    setOpen(false);
    setAtTop(window.scrollY < 24);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-lock", open);
    return () => document.documentElement.classList.remove("menu-lock");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isHome = pathname === "/";
  const overHero = isHome && atTop;

  return (
    <>
      <motion.header
        className={cn(
          "site-header fixed inset-x-0 top-0 z-[105] border-b transition-[background-color,border-color,color,backdrop-filter] duration-500",
          atTop
            ? overHero
              ? "border-transparent bg-forest/55 text-paper backdrop-blur-md [text-shadow:0_1px_12px_rgba(0,0,0,0.55)]"
              : "border-transparent bg-transparent text-ink"
            : "border-line bg-paper/95 text-ink backdrop-blur-md",
        )}
        initial={false}
        animate={{ y: hidden ? "-101%" : "0%" }}
        transition={{ duration: 0.65, ease: EASE }}
      >
        <div className="shell flex h-[68px] items-center justify-between gap-6 md:h-[80px]">
          <Link
            href="/"
            aria-label="Jade River Resort — home"
            className="group flex items-center"
          >
            <BrandLockup light={overHero} />
          </Link>

          <nav className="hidden items-center gap-8 xl:flex" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "site-nav-link link-line font-sans font-semibold text-[11px] uppercase tracking-[0.16em] transition-colors",
                    active
                      ? overHero
                        ? "text-bronze-bright"
                        : "text-bronze-deep"
                      : overHero
                        ? "text-paper/90 hover:text-paper"
                        : "text-ink/65 hover:text-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            {pathname !== "/contact" ? (
              <Link
                href="/contact"
                className="site-nav-cta btn btn-clay hidden !py-3 !px-5 sm:inline-flex"
              >
                Reserve directly
                <Arrow />
              </Link>
            ) : null}

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="site-hamburger group flex h-10 w-10 flex-col items-end justify-center gap-[5px] xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <span className={cn("block h-px w-7 transition-all duration-500 group-hover:w-5", overHero ? "bg-paper" : "bg-charcoal")} />
              <span className={cn("block h-px w-5 transition-all duration-500 group-hover:w-7", overHero ? "bg-paper" : "bg-charcoal")} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[115] flex flex-col bg-forest text-paper"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            <div className="shell flex h-[68px] items-center justify-between md:h-[80px]">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                aria-label="Jade River Resort — home"
              >
                <BrandLockup light invertLogo />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center"
                aria-label="Close menu"
              >
                <span className="relative block h-4 w-6">
                  <span className="absolute left-0 top-1/2 block h-px w-6 rotate-45 bg-paper" />
                  <span className="absolute left-0 top-1/2 block h-px w-6 -rotate-45 bg-paper" />
                </span>
              </button>
            </div>

            <div className="shell flex flex-1 flex-col justify-center pb-10">
              <nav aria-label="Mobile" className="flex flex-col">
                {[{ label: "Home", href: "/" }, ...nav, { label: "Contact", href: "/contact" }].map(
                  (item, i) => (
                    <div key={item.href} className="overflow-hidden border-b border-line-light">
                      <motion.div
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{
                          duration: 0.8,
                          ease: EASE,
                          delay: 0.22 + i * 0.06,
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="group flex items-baseline justify-between py-[clamp(0.7rem,2vw,1.1rem)]"
                        >
                          <span className="font-sans text-[clamp(1.35rem,3.6vw,2rem)] font-medium leading-[1.2] tracking-[-0.015em] transition-colors group-hover:text-bronze-bright">
                            {item.label}
                          </span>
                          <span className="font-mono text-[10px] tracking-[0.2em] text-paper/65">
                            0{i + 1}
                          </span>
                        </Link>
                      </motion.div>
                    </div>
                  ),
                )}
              </nav>

              <motion.div
                className="mt-10 flex flex-wrap items-end justify-between gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                <div className="eyebrow leading-[1.9] text-paper/65">
                  Pahalgam, Jammu &amp; Kashmir
                  <br />
                  {site.coordsDisplay}
                </div>
                <div className="text-right">
                  <a
                    href={`https://wa.me/${site.whatsapp}`}
                    className="link-line font-sans text-[1rem] font-medium text-paper"
                  >
                    {site.phone}
                  </a>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/65">
                    Direct bookings only
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function BrandLockup({
  light = false,
  invertLogo = false,
}: {
  light?: boolean;
  invertLogo?: boolean;
}) {
  return (
    <span className="flex items-center gap-2.5 md:gap-3">
      <span
        className={cn(
          "font-display text-[1.1rem] font-semibold leading-none tracking-[-0.04em] md:text-[1.25rem] xl:text-[1.35rem]",
          light ? "text-paper" : "text-ink",
        )}
      >
        Jade River
      </span>
      <span
        className={cn(
          "font-display text-[0.8rem] font-medium leading-none tracking-[0.02em] md:text-[0.9rem]",
          light ? "text-paper/75" : "text-ink/55",
        )}
      >
        by
      </span>
      <Image
        src={
          invertLogo || light
            ? "/images/jade/logo-defoy-white.png" /* 04 White on dark field */
            : "/images/jade/logo-defoy-forest.png" /* 02 Warm Forest on Linen */
        }
        alt="Defoy"
        title="Defoy"
        width={480}
        height={430}
        priority
        className="h-7 w-auto -translate-y-0.5 md:h-8 md:-translate-y-[3px] xl:h-10 xl:-translate-y-1"
      />
    </span>
  );
}

function Arrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className="arrow-static"
    >
      <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

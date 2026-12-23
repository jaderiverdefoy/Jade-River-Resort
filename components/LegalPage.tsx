import type { ReactNode } from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LegalLink = {
  label: string;
  href: string;
};

export default function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
  email,
  contactText,
  links = [],
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  updated: string;
  sections: LegalSection[];
  email: string;
  contactText: string;
  links?: LegalLink[];
}) {
  const sectionId = (value: string) =>
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  return (
    <>
      <PageHeader
        eyebrow={eyebrow}
        title={title}
        intro={intro}
        aside={
          <div className="border-t border-line pt-5">
            <p className="eyebrow text-ink/65">Last updated</p>
            <p className="mt-2 text-[0.92rem] text-ink/75">{updated}</p>
            <a
              href={`mailto:${email}`}
              className="link-line mt-3 inline-block break-all text-[0.9rem]"
            >
              {email}
            </a>
          </div>
        }
      />

      <section className="shell pb-24 md:pb-32">
        <div className="grid gap-12 md:grid-cols-12">
          <aside className="md:col-span-3">
            <div className="md:sticky md:top-28" data-reveal="fade">
              <p className="eyebrow text-ink/65">On this page</p>
              <ul className="mt-5 space-y-3">
                {sections.map((section, i) => (
                  <li key={section.title}>
                    <a
                      href={`#${sectionId(section.title)}`}
                      className="link-line flex items-baseline gap-3 text-[0.92rem] text-ink/70 hover:text-ink"
                    >
                      <span className="num text-ink/65">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {section.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact"
                    className="link-line flex items-baseline gap-3 text-[0.92rem] text-ink/70 hover:text-ink"
                  >
                    <span className="num text-ink/65">
                      {String(sections.length + 1).padStart(2, "0")}
                    </span>
                    Contact us
                  </a>
                </li>
              </ul>

              <div className="mt-10 border-t border-line pt-5">
                <p className="eyebrow text-ink/65">Questions</p>
                <a
                  href={`mailto:${email}`}
                  className="link-line mt-2 inline-block break-all text-[0.9rem]"
                >
                  {email}
                </a>
              </div>
            </div>
          </aside>

          <div className="md:col-span-8 md:col-start-5">
            {sections.map((section, i) => (
              <section
                key={section.title}
                id={sectionId(section.title)}
                className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0 md:py-14"
                data-reveal="zoom"
                style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }}
              >
                <div className="flex items-baseline justify-between gap-6">
                  <h2 className="font-sans text-[clamp(1.15rem,1.8vw,1.5rem)] font-medium leading-[1.3]">
                    {section.title}
                  </h2>
                  <span className="num shrink-0 text-ink/65">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-6 max-w-[70ch] text-[1rem] leading-[1.85] text-ink/75"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bullets?.length ? (
                  <ul className="mt-6 space-y-4">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-baseline gap-4 border-b border-line pb-4 text-[1rem] leading-relaxed text-ink/75"
                      >
                        <span className="mt-[0.55em] h-1 w-1 shrink-0 bg-copper" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <section
              id="contact"
              className="scroll-mt-28 border-t border-line py-10 md:py-14"
              data-reveal="zoom"
            >
              <div className="flex items-baseline justify-between gap-6">
                <h2 className="font-sans text-[clamp(1.15rem,1.8vw,1.5rem)] font-medium leading-[1.3]">
                  Contact us
                </h2>
                <span className="num shrink-0 text-ink/65">
                  {String(sections.length + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-6 max-w-[70ch] text-[1rem] leading-[1.85] text-ink/75">
                {contactText}{" "}
                <a href={`mailto:${email}`} className="link-line break-all text-ink">
                  {email}
                </a>
                .
              </p>
            </section>

            {links.length ? (
              <div
                className="flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-8"
                data-reveal="fade"
              >
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="link-line text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-copper"
                  >
                    {link.label} →
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}

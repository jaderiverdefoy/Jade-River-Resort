"use client";

import Link from "next/link";
import { useRef } from "react";
import { stats } from "@/lib/content";
import type { Review } from "@/lib/googleReviews";
import CountUp from "@/components/ui/CountUp";
import ReviewText from "@/components/ReviewText";
import { numberWord } from "@/lib/utils";

export default function GuestNotes({
  reviews,
  googleMapsUrl,
  roomsTotal = 13,
}: {
  reviews: Review[];
  googleMapsUrl?: string | null;
  roomsTotal?: number;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const statList = stats.map((stat) =>
    stat.label === "Rooms, no more" ? { ...stat, value: roomsTotal } : stat,
  );

  const nudge = (dir: 1 | -1) => {
    rail.current?.scrollBy({ left: dir * 380, behavior: "smooth" });
  };

  return (
    <section className="relative border-t border-line-light bg-forest py-20 text-paper md:py-28" aria-labelledby="reviews-heading">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <span className="eyebrow text-paper/65" data-reveal>
              09 — Guest notes
            </span>
            <h3
              id="reviews-heading"
              className="mt-4 text-[clamp(2.1rem,4.2vw,4.1rem)] leading-[1.04]"
              data-reveal
            >
              <em className="mark-sage">Small numbers.</em> That’s the point.
            </h3>
          </div>
          <p className="body-copy max-w-sm text-paper/80 md:col-span-4 md:col-start-9" data-reveal>
            {numberWord(roomsTotal)} rooms, a handful of staff, and guests who tend to stay longer
            than they planned. These are their notes.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-y-10 border-y border-line-light py-10 md:grid-cols-4 md:gap-6">
          {statList.map((s, i) => (
            <div
              key={s.label}
              className="md:border-l md:border-line-light md:pl-6 md:first:border-l-0 md:first:pl-0"
              data-reveal="zoom"
              style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
            >
              <p className="font-display text-[clamp(2.2rem,3.8vw,3.8rem)] leading-[1.04] tracking-[-0.015em]">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-paper/65">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-end justify-between gap-6" data-reveal="fade">
          <span className="eyebrow text-paper/65">Notes from guests</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Previous reviews"
              className="flex h-10 w-10 items-center justify-center border border-line transition-colors hover:border-walnut hover:bg-forest hover:text-paper"
            >
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Next reviews"
              className="flex h-10 w-10 items-center justify-center border border-line transition-colors hover:border-walnut hover:bg-forest hover:text-paper"
            >
              <Arrow dir="right" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={rail}
        className="no-scrollbar mt-6 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-[clamp(1.15rem,4.2vw,5rem)] pb-4"
      >
        {reviews.length === 0 ? (
          <article className="w-[min(84vw,420px)] shrink-0 border border-line bg-paper p-6 text-ink">
            <p className="font-sans text-[1.15rem] font-medium leading-[1.3]">
              No guest notes yet.
            </p>
            <p className="mt-4 text-[0.93rem] leading-[1.7] text-ink/70">
              Be the first to share your stay.
            </p>
            <Link
              href="/reviews#write"
              className="link-line mt-6 inline-block font-mono text-[10px] uppercase tracking-[0.18em]"
            >
              Leave a note →
            </Link>
          </article>
        ) : (
          reviews.map((review, i) => (
            <article
              key={`${review.name}-${i}`}
              className="group w-[min(84vw,360px)] shrink-0 snap-start border border-line bg-paper p-6 text-ink transition-colors duration-500 hover:border-ink/40"
              data-reveal="zoom"
              style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] tracking-[0.18em] text-clay" aria-label={`${review.rating} out of 5 stars`}>
                  {"★".repeat(review.rating)}
                  <span className="text-ink/15">{"★".repeat(5 - review.rating)}</span>
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/65">
                  {review.date}
                </span>
              </div>
              {review.title ? (
                <h3 className="mt-6 font-sans text-[1.15rem] font-medium leading-[1.3] tracking-[-0.01em] transition-colors duration-500 group-hover:text-clay">
                  {review.title}
                </h3>
              ) : null}
              <ReviewText
                body={review.body}
                className={`${
                  review.title ? "mt-4" : "mt-6"
                } text-[0.93rem] leading-[1.7] text-ink/70`}
              />
              <div className="mt-8 flex items-center justify-between border-t border-line pt-4">
                <p className="text-[0.9rem]">{review.name}</p>
                {review.from ? (
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/65">
                    {review.from}
                  </p>
                ) : null}
              </div>
            </article>
          ))
        )}
      </div>

      <div className="shell mt-8 flex flex-wrap items-center justify-between gap-4" data-reveal="fade">
        <p
          className="max-w-md font-mono text-[9px] uppercase leading-[1.9] tracking-[0.16em] text-paper/65"
        >
          Notes left by guests who stayed with us.
        </p>
        <div className="flex flex-wrap items-center gap-6">
          {googleMapsUrl ? (
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line font-mono text-[10px] uppercase tracking-[0.2em]"
            >
              Reviews from Google ↗
            </a>
          ) : null}
          <Link href="/reviews" className="link-line font-mono text-[10px] uppercase tracking-[0.2em]">
            All reviews
          </Link>
          <Link href="/reviews#write" className="link-line font-mono text-[10px] uppercase tracking-[0.2em] text-walnut">
            Leave a note →
          </Link>
        </div>
      </div>
    </section>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className={`arrow-static ${dir === "left" ? "rotate-180" : ""}`}
    >
      <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

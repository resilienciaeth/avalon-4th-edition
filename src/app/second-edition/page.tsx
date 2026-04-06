"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

export default function SecondEditionPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const header = useReveal<HTMLDivElement>();
  const videoSection = useReveal<HTMLDivElement>();
  const details = useReveal<HTMLDivElement>();
  const closing = useReveal<HTMLDivElement>();

  function handlePlay() {
    if (videoRef.current) {
      videoRef.current.play();
      setPlaying(true);
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div
        ref={header.ref}
        className={`mx-auto max-w-3xl px-6 pt-16 text-center md:pt-24 ${header.visible ? "animate-fade-in-up" : "opacity-0"
          }`}
      >
        <Link
          href="/"
          className="mb-10 inline-block text-xs uppercase tracking-widest text-foreground/40 transition-colors hover:text-accent"
        >
          ← Back
        </Link>

        <h1 className="font-serif text-5xl font-light tracking-wide text-foreground md:text-7xl">
          The Second Edition
        </h1>
      </div>

      <section
        ref={videoSection.ref}
        className={`mx-auto max-w-3xl px-6 pt-16 md:pt-20 ${videoSection.visible ? "animate-fade-in-up animate-delay-1" : "opacity-0"
          }`}
      >
        <div className="relative overflow-hidden rounded-xl border border-card-border">
          <video
            ref={videoRef}
            className="aspect-video w-full object-cover"
            controls={playing}
            playsInline
            preload="none"
            poster="/assets/artwork.webp"
            src="/assets/video1.mp4"
            onEnded={() => setPlaying(false)}
          />

          {!playing && (
            <button
              onClick={handlePlay}
              className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors duration-300 hover:bg-black/40"
              aria-label="Play video"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/70 bg-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-accent hover:bg-accent/20 md:h-24 md:w-24">
                <svg
                  className="ml-1 h-8 w-8 text-white md:h-10 md:w-10"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </button>
          )}
        </div>

        <p className="mt-6 text-center font-serif text-lg tracking-wide text-foreground/60 md:text-xl">
          This video highlights the complete meaning of this months chosen Mirror.
        </p>
      </section>

      <section
        ref={details.ref}
        className={`mx-auto max-w-2xl px-6 py-20 md:py-28 ${details.visible ? "animate-fade-in-up" : "opacity-0"
          }`}
      >
        <h2 className="mb-10 text-center font-serif text-2xl font-light tracking-wide text-foreground/80 md:text-3xl">
          Here are the details for the second edition of the Avalon Letters:
        </h2>

        <div className="space-y-5">
          {[
            { label: "Total Editions", value: "1,000" },
            { label: "Letter sent on", value: "April 5th" },
            {
              label: "Mirror featured",
              value: "Letters to the Subconscious",
            },
            { label: "Total Countries", value: "33" },
            { label: "Next Letter", value: "May 5th" },
          ].map((item, i) => (
            <div
              key={item.label}
              className="flex items-baseline justify-between border-b border-card-border pb-4"
              style={{ animationDelay: `${0.1 * (i + 1)}s` }}
            >
              <span className="text-sm uppercase tracking-widest text-foreground/40">
                {item.label}
              </span>
              <span className="font-serif text-lg text-accent md:text-xl">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section
        ref={closing.ref}
        className={`mx-auto max-w-2xl px-6 pb-32 text-center ${closing.visible ? "animate-fade-in-up" : "opacity-0"
          }`}
      >
        <div className="rounded-xl border border-card-border bg-card-bg/50 px-8 py-12 md:px-14 md:py-16">
          <p className="font-serif text-lg leading-loose tracking-wide text-foreground/70 md:text-xl">
            Thank you, from the bottom of my heart, for being part of this
            group of individuals that chose the real over the digital.
          </p>
          <p className="mt-6 font-serif text-lg italic leading-loose tracking-wide text-foreground/50 md:text-xl">
            In a world that rushes toward the weightless and the fleeting, you
            chose ink over pixels, paper over glass, something you can hold in
            your hands when the screens go dark. You chose to slow down, to sit
            with a letter the way one sits with an old friend. There is a
            courage in that, a quiet rebellion against the noise. Every envelope
            sealed is a small act of faith: that beauty still lives in the
            tangible, that words pressed into paper carry a warmth no algorithm
            can replicate. You remind me why I write. You remind me that on the
            other side of every letter, there is a real soul reading it, and
            that alone makes every word worth choosing carefully.
          </p>
        </div>
      </section>
    </main>
  );
}

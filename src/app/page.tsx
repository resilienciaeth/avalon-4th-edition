"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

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

interface CardProps {
  imageSrc: string;
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
  delay: string;
  visible: boolean;
}

function Card({
  imageSrc,
  title,
  subtitle,
  href,
  external,
  delay,
  visible,
}: CardProps) {
  const inner = (
    <div
      className={`card-shimmer group relative overflow-hidden rounded-xl border border-card-border bg-card-bg
        transition-all duration-500 hover:border-accent/30 hover:shadow-[0_0_40px_rgba(201,185,154,0.06)]
        ${visible ? "animate-fade-in-up" : "opacity-0"} ${delay}`}
    >
      <div className="relative aspect-4/3 w-full overflow-hidden">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-card-bg via-card-bg/40 to-transparent" />
      </div>

      <div className="relative px-5 pb-6 pt-3">
        <h3 className="font-serif text-xl font-semibold tracking-wide text-foreground md:text-2xl">
          {title}
        </h3>
        <p className="mt-1 text-sm text-foreground/50">{subtitle}</p>

        <span className="mt-3 inline-flex items-center gap-1 text-xs uppercase tracking-widest text-accent/70 transition-all duration-300 group-hover:gap-2 group-hover:text-accent">
          Explore
          <svg
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </span>
      </div>
    </div>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }

  return <Link href={href}>{inner}</Link>;
}

export default function Home() {
  const hero = useReveal<HTMLDivElement>();
  const cards = useReveal<HTMLDivElement>();

  return (
    <main className="min-h-screen bg-background">
      <section className="relative h-screen w-full overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          src="/assets/video1.mp4"
        />

        <div className="absolute inset-0 bg-black/30" />

        <div className="pointer-events-none absolute bottom-0 left-0 h-[45%] w-full bg-linear-to-t from-background via-background/80 to-transparent" />

        <div
          ref={hero.ref}
          className={`absolute bottom-[10%] left-0 w-full text-center ${hero.visible ? "animate-fade-in-up" : "opacity-0"
            }`}
        >
          <h1 className="font-serif text-5xl font-light tracking-wide text-foreground md:text-7xl lg:text-8xl">
            Avalon<span className="text-accent">:</span>
            <br className="md:hidden" /> The Fourth Letter
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-6 py-20 text-center md:py-28">
        <ParagraphReveal />
      </section>

      <section
        ref={cards.ref}
        className="mx-auto max-w-6xl px-6 pb-32 md:px-10"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card
            imageSrc="/assets/avalon.png"
            title="Join the Telegram Group"
            subtitle="Connect with the community"
            href="https://t.me/+PJ04Ovcqm2gzMDhh"
            external
            delay="animate-delay-1"
            visible={cards.visible}
          />
          <Card
            imageSrc="/assets/artwork.jpg"
            title="Acquire the Mirror"
            subtitle="Claim your reflection"
            href="https://mirrorsbyviulet.com/products/the-noxious-orchard-of-vice-mirror?utm_source=4thletterlanding&utm_campaign=avalon_fourth&utm_medium=avalonlandingpage"
            external
            delay="animate-delay-2"
            visible={cards.visible}
          />
          <Card
            imageSrc="/assets/letter.jpg"
            title="The Fourth Edition Details"
            subtitle="Everything you need to know"
            href="/fourth-edition"
            delay="animate-delay-3"
            visible={cards.visible}
          />
        </div>
      </section>
    </main>
  );
}

function ParagraphReveal() {
  const { ref, visible } = useReveal<HTMLParagraphElement>();

  return (
    <p
      ref={ref}
      className={`font-serif text-lg leading-relaxed tracking-wide text-foreground/70 md:text-xl ${visible ? "animate-fade-in-up" : "opacity-0"
        }`}
    >
      Here you can find all the information regarding the fourth Avalon drop.
      <br />
      <span className="text-accent/90">Exclusive to members.</span>
    </p>
  );
}

"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "500+", label: "Happy Clients" },
  { value: "10+", label: "Luxury Vehicles" },
  { value: "24/7", label: "Available" },
  { value: "5★", label: "Rated Service" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      gsap.fromTo(
        ".about-left",
        { x: -80, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        ".about-right",
        { x: 80, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section id="about" ref={sectionRef} className="bg-[#111111] py-20">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div className="about-left">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[var(--gold)]">ABOUT US</p>
          <h2 className="font-[var(--font-cormorant)] text-4xl font-semibold leading-tight text-[var(--text)] md:text-6xl">
            Calgary&apos;s Most Trusted Chauffeur Service
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-[var(--text)]/75 md:text-lg">
            We deliver a truly premium travel experience through luxury vehicles, professionally trained
            chauffeurs, and an uncompromising commitment to safety. From airport transfers to milestone
            events, every journey is planned with precision, discretion, and first-class hospitality.
          </p>
          <Link
            href="#contact"
            className="mt-8 inline-flex rounded-full border border-[var(--gold)] px-7 py-3 text-sm uppercase tracking-[0.18em] text-[var(--gold)] transition-all duration-300 hover:bg-[var(--gold)] hover:text-[#0a0a0a]"
          >
            Learn More
          </Link>
        </div>

        <div className="about-right grid grid-cols-1 gap-5 sm:grid-cols-2">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-2xl border border-[rgba(201,168,76,0.2)] bg-[#0f0f0f] p-6"
            >
              <p className="font-[var(--font-cormorant)] text-5xl font-semibold leading-none text-[var(--gold)]">
                {stat.value}
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.12em] text-[var(--text)]">{stat.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

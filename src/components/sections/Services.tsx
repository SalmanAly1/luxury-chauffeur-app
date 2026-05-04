"use client";

import { useRef } from "react";
import { Briefcase, Heart, Map, Plane, Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    name: "Airport Transfers",
    description:
      "Punctual, stress-free pickups and drop-offs with flight-aware scheduling and luxury comfort.",
    Icon: Plane,
  },
  {
    name: "Wedding Events",
    description:
      "Elegant chauffeur experiences for your special day, with polished arrivals and seamless timing.",
    Icon: Heart,
  },
  {
    name: "Corporate Events",
    description:
      "Executive transportation designed for professionalism, discretion, and reliable schedules.",
    Icon: Briefcase,
  },
  {
    name: "Tour Services",
    description:
      "Private city and destination tours tailored to your itinerary, pace, and premium preferences.",
    Icon: Map,
  },
  {
    name: "Grad & Prom",
    description:
      "Luxury rides for unforgettable celebrations with safety, style, and red-carpet confidence.",
    Icon: Star,
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".service-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.14,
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
    <section id="services" ref={sectionRef} className="bg-[#0a0a0a] py-20">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[var(--gold)]">WHAT WE OFFER</p>
        <h2 className="mb-12 font-[var(--font-cormorant)] text-4xl font-semibold text-[var(--text)] md:text-6xl">
          Our Premium Services
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-6">
          {services.map((service, index) => {
            const isBottomRow = index >= 3;
            const bottomRowSpan = index === 3 ? "md:col-start-2 md:col-span-2" : "md:col-start-4 md:col-span-2";
            const topRowSpan = "md:col-span-2";
            const spanClass = isBottomRow ? bottomRowSpan : topRowSpan;

            return (
              <article
                key={service.name}
                className={`service-card group rounded-2xl border border-transparent bg-[#111111] p-7 transition-all duration-300 hover:border-[var(--gold)] hover:shadow-[0_0_30px_rgba(201,168,76,0.18)] ${spanClass}`}
              >
                <service.Icon className="mb-5 h-8 w-8 text-[var(--gold)]" />
                <h3 className="font-[var(--font-cormorant)] text-3xl font-semibold text-[var(--text)]">
                  {service.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text)]/70">{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

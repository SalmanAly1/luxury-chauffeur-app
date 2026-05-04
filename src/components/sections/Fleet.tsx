"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const fleet = [
  {
    name: "Mercedes-Benz E Class Sedan",
    price: "$90/hr",
    category: "Sedan",
    image: "/assets/images/mercedes-e-class.jpg",
  },
  {
    name: "Mercedes-Benz S Class Sedan",
    price: "$120/hr",
    category: "Sedan",
    image: "/assets/images/mercedes-s-class.jpg",
  },
  {
    name: "Mercedes-Benz GLE SUV",
    price: "$110/hr",
    category: "SUV",
    image: "/assets/images/mercedes-gle.jpg",
  },
  {
    name: "Mercedes-Benz S Class SUV",
    price: "$120/hr",
    category: "SUV",
    image: "/assets/images/mercedes-s-suv.jpg",
  },
  {
    name: "Mercedes-Benz Van",
    price: "$95/hr",
    category: "Van",
    image: "/assets/images/mercedes-van.jpg",
  },
  {
    name: "BMW 5 Series Sedan",
    price: "$90/hr",
    category: "Sedan",
    image: "/assets/images/bmw-5-series.jpg",
  },
  {
    name: "BMW X5 SUV",
    price: "$110/hr",
    category: "SUV",
    image: "/assets/images/bmw-x5.jpg",
  },
  {
    name: "BMW X7 SUV",
    price: "$120/hr",
    category: "SUV",
    image: "/assets/images/bmw-x7.jpg",
  },
  {
    name: "Audi A6 Sedan",
    price: "$90/hr",
    category: "Sedan",
    image: "/assets/images/audi-a6.jpg",
  },
  {
    name: "Audi Q7 SUV",
    price: "$110/hr",
    category: "SUV",
    image: "/assets/images/audi-q7.jpg",
  },
];

export default function Fleet() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".fleet-card");
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { x: 90, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            delay: index * 0.06,
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  return (
    <section id="fleet" ref={sectionRef} className="bg-[#0f0f0f] py-20">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[var(--gold)]">OUR FLEET</p>
        <h2 className="mb-10 font-[var(--font-cormorant)] text-4xl font-semibold text-[var(--text)] md:text-6xl">
          Explore Our Luxury Fleet
        </h2>

        <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-color:#C9A84C_#1a1a1a]">
          {fleet.map((car) => (
            <article
              key={car.name}
              className="fleet-card group min-w-[290px] snap-start overflow-hidden rounded-2xl border border-transparent bg-[var(--surface)] transition-all duration-300 hover:border-[var(--gold)] md:min-w-[360px]"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="bg-[var(--surface)] p-6">
                <h3 className="font-[var(--font-cormorant)] text-3xl font-semibold text-[var(--text)]">
                  {car.name}
                </h3>
                <div className="mt-2 flex items-center justify-between text-sm text-[var(--text)]/80">
                  <span>{car.category}</span>
                  <span className="font-medium text-[var(--gold)]">{car.price}</span>
                </div>

                <button
                  type="button"
                  className="mt-6 w-full translate-y-3 rounded-full border border-[var(--gold)] px-5 py-2 text-xs uppercase tracking-[0.2em] text-[var(--gold)] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[var(--gold)] hover:text-[#0a0a0a]"
                >
                  View Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

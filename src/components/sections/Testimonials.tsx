"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Absolutely flawless service. The driver was on time, professional, and the car was immaculate.",
    name: "Sarah M",
    occasion: "Wedding",
  },
  {
    quote:
      "Best corporate transport in Calgary. Used them 20+ times, never disappointed.",
    name: "James K",
    occasion: "Corporate Client",
  },
  {
    quote:
      "Made our prom night unforgettable. Pure luxury from start to finish.",
    name: "Emily R",
    occasion: "Prom Night",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.18 },
  },
};

const card = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

function Stars() {
  return (
    <div className="flex gap-1 text-[var(--gold)]">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-[#111111] py-20">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[var(--gold)]">
          WHAT CLIENTS SAY
        </p>
        <h2 className="mb-12 font-[var(--font-cormorant)] text-4xl font-semibold text-[var(--text)] md:text-6xl">
          Real Experiences
        </h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid gap-6 lg:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.article
              key={t.name}
              variants={card}
              className="rounded-2xl border border-[rgba(201,168,76,0.22)] bg-[#0f0f0f] p-7"
            >
              <Stars />
              <p className="mt-5 text-base italic leading-8 text-[var(--text)]/75">
                “{t.quote}”
              </p>
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <p className="font-medium text-[var(--gold)]">{t.name}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--text)]/60">
                  {t.occasion}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


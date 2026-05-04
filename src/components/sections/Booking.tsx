"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Booking() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".booking-reveal",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section id="booking" ref={sectionRef} className="bg-[#0a0a0a] py-20">
      <div className="mx-auto w-full max-w-5xl px-6 lg:px-10">
        <p className="booking-reveal mb-4 text-xs uppercase tracking-[0.4em] text-[var(--gold)]">
          RESERVATIONS
        </p>
        <h2 className="booking-reveal mb-10 font-[var(--font-cormorant)] text-4xl font-semibold text-[var(--text)] md:text-6xl">
          Book Your Ride
        </h2>

        <form className="booking-reveal grid grid-cols-1 gap-5 md:grid-cols-2">
          <input className="booking-field" type="text" placeholder="Full Name" />
          <input className="booking-field" type="tel" placeholder="Phone Number" />
          <input className="booking-field" type="text" placeholder="Pick-up Location" />
          <input className="booking-field" type="text" placeholder="Drop-off Location" />
          <input className="booking-field" type="date" />
          <input className="booking-field" type="time" />

          <select className="booking-field" defaultValue="">
            <option value="" disabled>
              Vehicle Type
            </option>
            <option>Mercedes-Benz E Class Sedan</option>
            <option>Mercedes-Benz S Class Sedan</option>
            <option>Mercedes-Benz GLE SUV</option>
            <option>Mercedes-Benz S Class SUV</option>
            <option>Mercedes-Benz Van</option>
            <option>BMW 5 Series Sedan</option>
            <option>BMW X5 SUV</option>
            <option>BMW X7 SUV</option>
            <option>Audi A6 Sedan</option>
            <option>Audi Q7 SUV</option>
          </select>

          <input className="booking-field" type="number" min={1} placeholder="Passengers Count" />

          <textarea
            className="booking-field md:col-span-2 min-h-36 resize-y"
            placeholder="Special Requests"
          />

          <button
            type="submit"
            className="md:col-span-2 w-full rounded-xl bg-[var(--gold)] px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#0a0a0a] transition-transform duration-300 hover:scale-[1.01]"
          >
            Submit Reservation
          </button>
        </form>
      </div>
    </section>
  );
}

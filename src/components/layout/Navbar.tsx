"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const navItems = [
  { label: "Home", href: "#" },
  { label: "Fleet", href: "#fleet" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      if (!navRef.current) return;
      gsap.fromTo(
        navRef.current,
        { y: -40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
      );
    },
    { scope: navRef },
  );

  const shellClass = isScrolled
    ? "bg-[rgba(10,10,10,0.8)] backdrop-blur-xl border-[rgba(201,168,76,0.2)]"
    : "bg-transparent border-transparent";

  return (
    <header
      ref={navRef}
      className={`fixed top-0 z-50 w-full border-b transition-all duration-500 ${shellClass}`}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="#"
          className="font-[var(--font-cormorant)] text-3xl font-bold tracking-[0.15em] text-[var(--gold)]"
        >
          ALPHA
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm tracking-[0.18em] text-[var(--text)] transition-colors duration-300 hover:text-[var(--gold)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="#contact"
            className="rounded-full border border-[var(--gold)] px-6 py-2 text-sm tracking-[0.14em] text-[var(--gold)] transition-all duration-300 hover:bg-[var(--gold)] hover:text-black"
          >
            Book a Ride
          </Link>
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-[var(--gold)] md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isMobileOpen}
          onClick={() => setIsMobileOpen((prev) => !prev)}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[rgba(201,168,76,0.2)] bg-[rgba(10,10,10,0.95)] backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-5 px-6 py-6">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm tracking-[0.18em] text-[var(--text)] transition-colors duration-300 hover:text-[var(--gold)]"
                  onClick={() => setIsMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="#contact"
                className="mt-2 inline-flex w-fit rounded-full border border-[var(--gold)] px-6 py-2 text-sm tracking-[0.14em] text-[var(--gold)] transition-all duration-300 hover:bg-[var(--gold)] hover:text-black"
                onClick={() => setIsMobileOpen(false)}
              >
                Book a Ride
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

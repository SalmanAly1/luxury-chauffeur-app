"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const particlesRef = useRef<HTMLCanvasElement | null>(null);

  useGSAP(
    () => {
      if (!heroRef.current) return;
      gsap.fromTo(
        ".hero-reveal",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 1.2,
          ease: "power3.out",
        },
      );
    },
    { scope: heroRef },
  );

  useEffect(() => {
    const canvas = particlesRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const dpr = Math.max(1, window.devicePixelRatio || 1);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    type Particle = { x: number; y: number; r: number; vy: number };
    const w = () => canvas.getBoundingClientRect().width;
    const h = () => canvas.getBoundingClientRect().height;

    const particles: Particle[] = Array.from({ length: 80 }).map(() => ({
      x: Math.random() * w(),
      y: Math.random() * h(),
      r: 1 + Math.random() * 2.4,
      vy: 0.18 + Math.random() * 0.45,
    }));

    const draw = () => {
      const width = w();
      const height = h();
      ctx.clearRect(0, 0, width, height);

      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = "rgba(201,168,76,0.3)";

      for (const p of particles) {
        p.y -= p.vy;
        p.x += Math.sin(p.y * 0.01) * 0.15;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      raf = window.requestAnimationFrame(draw);
    };

    raf = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={heroRef} className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/assets/videos/12882698_2160_3840_30fps.mp4" type="video/mp4" />
        <source src="/assets/videos/8345037-uhd_2160_3840_25fps.mp4" type="video/mp4" />
        <source src="/assets/videos/9520003-uhd_4096_2160_25fps.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-[rgba(0,0,0,0.65)]" />

      <canvas
        ref={particlesRef}
        className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
        aria-hidden="true"
      />

      <div className="hero-reveal relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 text-center">
        <p className="hero-reveal mb-5 text-xs uppercase tracking-[0.45em] text-[var(--gold)] md:text-sm">
          Premium Chauffeur Service
        </p>

        <h1 className="hero-reveal font-[var(--font-cormorant)] text-6xl font-bold leading-[0.9] text-[var(--text)] md:text-8xl lg:text-9xl">
          <span className="block">ARRIVE IN</span>
          <span className="block text-[#C9A84C]">STYLE</span>
        </h1>

        <p className="hero-reveal mt-6 max-w-2xl text-base text-[var(--text)]/70 md:text-xl">
          Calgary&apos;s finest luxury transportation experience
        </p>

        <div className="hero-reveal mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="#contact"
            className="rounded-full bg-[#C9A84C] px-8 py-3 text-sm uppercase tracking-[0.18em] text-[#0a0a0a] transition-transform duration-300 hover:scale-[1.03]"
          >
            Book a Ride
          </Link>
          <Link
            href="#fleet"
            className="rounded-full border border-[#C9A84C] px-8 py-3 text-sm uppercase tracking-[0.18em] text-[#C9A84C] transition-colors duration-300 hover:bg-[#C9A84C] hover:text-[#0a0a0a]"
          >
            View Fleet
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[#C9A84C]">
        <ChevronDown className="h-8 w-8 animate-bounce" aria-hidden="true" />
      </div>
    </section>
  );
}

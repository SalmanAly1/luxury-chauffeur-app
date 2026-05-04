"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

function PageLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Start slide-out at 2.5s, finish by 3.0s total.
    const t = window.setTimeout(() => setShow(false), 2500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          initial={{ y: 0 }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] bg-[#0a0a0a]"
        >
          {/* Spotlight + vignette */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.00)_0%,rgba(0,0,0,0.86)_62%,rgba(0,0,0,1)_100%)]" />
          <div className="pointer-events-none absolute inset-0 [box-shadow:inset_0_0_260px_rgba(0,0,0,0.98)]" />

          <div className="relative flex h-full w-full flex-col overflow-hidden px-6">
            {/* Text block (top 40%) */}
            <div className="relative z-10 flex h-[40vh] items-center justify-center">
              <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5, ease: "easeOut" }}
                className="text-xs uppercase tracking-[0.45em] text-[var(--gold)] md:text-sm"
              >
                PREMIUM CHAUFFEUR SERVICE
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 font-[var(--font-cormorant)] text-7xl font-bold tracking-[0.22em] text-[var(--gold)] md:text-9xl"
              >
                ALPHA
              </motion.h1>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 2.0, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 h-px w-72 origin-center bg-[var(--gold)]/80"
              />
            </div>
            </div>

            {/* Car block (bottom 60%) */}
            <div className="relative h-[60vh]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-full"
                style={{
                  background:
                    "radial-gradient(ellipse at center bottom, rgba(201,168,76,0.15) 0%, transparent 70%)",
                }}
              />

              <motion.div
                className="pointer-events-none absolute bottom-0 left-1/2 z-[4] h-[55vh] w-[70vw] max-w-[1100px] -translate-x-1/2"
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src="/assets/images/mercedes-s-class.jpg"
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-contain object-center"
                  style={{ filter: "brightness(0.7) contrast(1.1)" }}
                />

                {/* Dark overlay gradients to remove bright sky/background */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, transparent 40%, #0a0a0a 100%), linear-gradient(to bottom, transparent 60%, #0a0a0a 100%), rgba(0,0,0,0.4)",
                  }}
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Scroll to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-[var(--gold)] text-[#0a0a0a] shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function PageChrome({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <PageLoader />
      {children}
      <ScrollToTop />
    </>
  );
}


import Link from "next/link";
import { Camera, Globe, Link2 } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#050505] pt-16 pb-8">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-[var(--font-cormorant)] text-4xl font-bold tracking-[0.12em] text-[var(--gold)]">
              ALPHA
            </p>
            <p className="mt-4 max-w-xs text-sm leading-7 text-[var(--text)]/70">
              Premium chauffeur experiences crafted for luxury, comfort, and complete peace of mind.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { Icon: Globe, label: "Twitter" },
                { Icon: Camera, label: "Instagram" },
                { Icon: Link2, label: "LinkedIn" },
                { Icon: Globe, label: "Facebook" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="rounded-full border border-[rgba(201,168,76,0.4)] p-2 text-[var(--gold)] transition-colors hover:bg-[var(--gold)] hover:text-[#050505]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-[var(--font-cormorant)] text-2xl text-[var(--text)]">Quick Links</h3>
            <ul className="space-y-2 text-sm text-[var(--text)]/75">
              <li>
                <Link href="#">Home</Link>
              </li>
              <li>
                <Link href="#fleet">Fleet</Link>
              </li>
              <li>
                <Link href="#services">Services</Link>
              </li>
              <li>
                <Link href="#about">About</Link>
              </li>
              <li>
                <Link href="#booking">Reservations</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-[var(--font-cormorant)] text-2xl text-[var(--text)]">Our Services</h3>
            <ul className="space-y-2 text-sm text-[var(--text)]/75">
              <li>Airport Transfers</li>
              <li>Wedding Events</li>
              <li>Corporate Events</li>
              <li>Tour Services</li>
              <li>Grad &amp; Prom</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-[var(--font-cormorant)] text-2xl text-[var(--text)]">Contact</h3>
            <ul className="space-y-2 text-sm leading-7 text-[var(--text)]/75">
              <li>Phone: +1 (403) 555-0198</li>
              <li>Email: reservations@alphachauffeur.ca</li>
              <li>Address: 8th Avenue SW, Calgary, AB</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 h-px w-full bg-[var(--gold)]/45" />

        <p className="mt-6 text-center text-xs tracking-[0.14em] text-[var(--text)]/60">
          © {new Date().getFullYear()} ALPHA Chauffeur. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

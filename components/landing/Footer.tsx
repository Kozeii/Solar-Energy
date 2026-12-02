import { Suspense } from "react";
import { MapPin } from "lucide-react";
import Link from "next/link";
import { connection } from "next/server";

const navigationLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

async function CurrentYear() {
  await connection();
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="bg-forest-green text-white">
      <div className="site-container py-12 sm:py-14">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr] lg:gap-12">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              <Link
                className="rounded-sm underline-offset-4 hover:underline"
                href="#home"
              >
                Bella Energy Solar
              </Link>
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/75">
              Solar engineering, design, and energy solutions.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-white">
              Navigation
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-1">
              {navigationLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    className="text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline"
                    href={href}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-white">
              Location
            </h2>
            <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-white/75">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-solar-gold" />
              <span>Santa Maria, Bulacan, Philippines.</span>
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/20 pt-5 text-sm text-white/65">
          <p>
            &copy;{" "}
            <span className="inline-block min-w-[2.5ch] text-center">
              <Suspense fallback={<span aria-hidden="true">&nbsp;</span>}>
                <CurrentYear />
              </Suspense>
            </span>{" "}
            Bella Energy Solar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

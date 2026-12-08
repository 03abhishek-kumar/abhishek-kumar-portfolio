import fs from "node:fs";
import path from "node:path";
import { Globe, Sparkle } from "lucide-react";
import { navLinks, profile } from "@/content/profile";

/**
 * Drop a portrait at public/portrait.png (a cut-out PNG with a transparent
 * background looks best) and it appears behind the name automatically.
 */
const PORTRAIT = "/portrait.png";
const hasPortrait = fs.existsSync(path.join(process.cwd(), "public", PORTRAIT));

const stats = [
  { value: "2nd", label: ["SIH Mockathon", "2026"] },
  { value: "9", label: ["Product areas", "at Eduvantix"] },
  { value: "100+", label: ["DSA problems", "solved"] },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      {/* Top bar */}
      <header className="wrap relative z-20 flex items-start justify-between gap-6 py-5">
        <div className="label leading-relaxed">
          <p className="text-red">Software engineer</p>
          <p className="text-muted">Full-stack / AI products</p>
        </div>
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex gap-7">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="label text-muted transition-colors hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contact" className="label flex items-center gap-2 transition-colors hover:text-red">
          Open to internships <Sparkle className="size-3.5 fill-red text-red" aria-hidden />
        </a>
      </header>

      <div className="relative flex min-h-[clamp(640px,90svh,880px)] flex-col justify-end">
        {/* Backdrop word */}
        <p
          aria-hidden
          className="backdrop-word display pointer-events-none absolute inset-x-0 top-0 select-none text-center text-[min(24.5vw,340px)] leading-[0.8]"
        >
          Portfolio
        </p>

        {hasPortrait ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={PORTRAIT}
            alt={`Portrait of ${profile.name}`}
            className="rise pointer-events-none absolute bottom-0 left-1/2 h-[62%] max-w-none -translate-x-1/2 object-contain object-bottom md:h-[86%]"
          />
        ) : (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(ellipse_at_50%_100%,rgb(227_18_31/0.22),transparent_60%)]"
          />
        )}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />

        <div className="wrap relative z-10 grid gap-12 pb-12 pt-[30vw] md:grid-cols-[minmax(0,26rem)_1fr_15rem] md:items-end md:pt-0">
          {/* Left: intro */}
          <div className="rise">
            <p className="font-script text-6xl leading-none md:text-7xl">Hello, I&apos;m</p>
            <h1 className="display mt-1 text-[clamp(4rem,9vw,7.5rem)]">
              {profile.firstName}
              <br />
              {profile.lastName}
            </h1>
            <p className="display mt-5 text-xl leading-[1.08] tracking-wide text-red md:text-2xl">
              Software engineer &amp;
              <br />
              full-stack developer
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{profile.intro}</p>
            <p className="label mt-6 flex items-center gap-2">
              <Globe className="size-4 text-red" aria-hidden /> Based in {profile.location}
            </p>
          </div>

          <div className="hidden md:block" />

          {/* Right: tagline + stats */}
          <div>
            <div className="mb-10 flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line">
                <Sparkle className="size-4" aria-hidden />
              </span>
              <p className="text-sm leading-snug text-muted">
                Turning ideas into
                <br />
                working products.
              </p>
            </div>
            <dl>
              {stats.map((s) => (
                <div key={s.value} className="flex items-center gap-5 border-t border-line py-4">
                  <dt className="display w-20 text-4xl text-red">{s.value}</dt>
                  <dd className="label leading-relaxed text-muted">
                    {s.label[0]}
                    <br />
                    {s.label[1]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

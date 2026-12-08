import { ArrowRight, Lock } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import { profile } from "@/content/profile";

/* Card mock themes cycle so the row has rhythm, like a real set of screenshots. */
const themes = [
  { bg: "bg-[#111]", fg: "text-fg", sub: "text-muted", bar: "bg-white/10" },
  { bg: "bg-[#ebe8e1]", fg: "text-[#141414]", sub: "text-[#555]", bar: "bg-black/10" },
  { bg: "bg-red-deep", fg: "text-white", sub: "text-white/60", bar: "bg-white/15" },
];

function Mock({ p, i, wide }: { p: Project; i: number; wide: boolean }) {
  const aspect = wide ? "aspect-[16/10] lg:aspect-[16/8]" : "aspect-[16/10]";
  if (p.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={p.image} alt={`${p.title} screenshot`} className={`${aspect} w-full object-cover object-top`} />;
  }
  const t = themes[i % themes.length];
  return (
    <div className={`flex ${aspect} w-full flex-col p-[6%] ${t.bg} ${t.fg}`} aria-hidden>
      <div className="flex items-center justify-between">
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.14em]">{p.title}</span>
        <span className="flex gap-2">
          <span className={`h-1 w-5 ${t.bar}`} />
          <span className={`h-1 w-5 ${t.bar}`} />
          <span className={`h-1 w-5 ${t.bar}`} />
        </span>
      </div>
      <p className="display mt-auto max-w-[85%] text-[clamp(1.4rem,2.3vw,2.1rem)] leading-[1.04]">{p.tagline}</p>
      <p className={`mt-3 text-[0.6rem] uppercase tracking-[0.12em] ${t.sub}`}>{p.stack.slice(0, 4).join(" · ")}</p>
    </div>
  );
}

export function Projects() {
  return (
    <section id="work" className="wrap scroll-mt-4 py-16 md:py-20">
      <div className="flex items-center gap-6">
        <h2 className="display text-2xl tracking-wide md:text-3xl">Selected projects</h2>
        <span className="h-px flex-1 bg-line" />
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noreferrer"
          className="label flex items-center gap-3 text-muted transition-colors hover:text-fg"
        >
          View GitHub <ArrowRight className="size-4" aria-hidden />
        </a>
      </div>

      <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2">
        {projects.map((p, i) => {
          const href = p.links.live ?? p.links.github;
          const Wrapper = href ? "a" : "div";
          return (
            <li key={p.id} className="min-w-0">
              <Wrapper
                {...(href ? { href, target: "_blank", rel: "noreferrer" } : {})}
                className="group block"
                title={href ? undefined : p.note}
              >
                <div className="overflow-hidden border border-line transition-colors group-hover:border-red">
                  <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    <Mock p={p} i={i} wide />
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-5">
                  <span className="display text-4xl text-red">{p.index}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-semibold uppercase tracking-wide">{p.title}</h3>
                    <p className="label truncate text-muted">{p.categories.slice(0, 2).join(" / ")}</p>
                  </div>
                  {href ? (
                    <ArrowRight
                      className="size-5 shrink-0 text-muted transition-all group-hover:translate-x-1 group-hover:text-red"
                      aria-hidden
                    />
                  ) : (
                    <span className="label flex items-center gap-1.5 text-muted">
                      <Lock className="size-3.5" aria-hidden /> Private
                    </span>
                  )}
                </div>
              </Wrapper>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

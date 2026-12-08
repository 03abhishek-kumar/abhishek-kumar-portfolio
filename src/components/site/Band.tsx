import { Bug, Code2, Network, Quote, Rocket, Search, Sparkle } from "lucide-react";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { process } from "@/content/process";

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "PostgreSQL",
  "Prisma",
  "MongoDB",
  "Firebase",
  "Python",
  "AI integration",
  "Git",
  "Postman",
];

const steps = [
  { label: "Understand", Icon: Search },
  { label: "Architect", Icon: Network },
  { label: "Build", Icon: Code2 },
  { label: "Test", Icon: Bug },
  { label: "Ship", Icon: Rocket },
];

function Row({ title, sub, when }: { title: string; sub: string; when: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line py-4 last:border-b-0">
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="mt-0.5 text-sm text-muted">{sub}</p>
      </div>
      <p className="label shrink-0 pt-0.5 text-red">{when}</p>
    </div>
  );
}

export function Band() {
  const edu = profile.education;
  return (
    <section className="border-y border-line">
      <div className="wrap grid lg:grid-cols-[1.1fr_1.1fr_0.8fr]">
        {/* Experience & skills */}
        <div id="experience" className="scroll-mt-4 border-line py-14 lg:border-r lg:pr-10">
          <h2 className="display text-2xl tracking-wide md:text-3xl">Experience &amp; skills</h2>

          <p className="label mt-8 text-red">Experience</p>
          {experience.map((e) => (
            <Row key={e.organization} title={e.role} sub={e.organization} when={e.period} />
          ))}

          <p className="label mt-6 text-red">Education</p>
          <Row title={edu.degree} sub={edu.institution} when={edu.period.replace(" (expected)", "")} />

          <p className="label mt-6 text-red">Skills</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {skills.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Process */}
        <div id="process" className="scroll-mt-4 border-t border-line py-14 lg:border-t-0 lg:border-r lg:px-10">
          <h2 className="display text-2xl tracking-wide md:text-3xl">Work process</h2>
          <ol className="relative mt-8">
            {/* connecting line through the icon circles */}
            <span aria-hidden className="absolute bottom-6 left-[3.9rem] top-6 w-px bg-red/50" />
            {process.map((s, i) => {
              const { label, Icon } = steps[i];
              return (
                <li key={s.no} className="relative flex gap-4 pb-6 last:pb-0">
                  <span className="display w-8 pt-2.5 text-2xl text-red">{s.no}</span>
                  <span className="relative grid size-12 shrink-0 place-items-center rounded-full border border-red bg-bg">
                    <Icon className="size-[18px]" aria-hidden />
                  </span>
                  <div className="pt-1">
                    <p className="label text-red">{label}</p>
                    <p className="mt-1 text-sm leading-snug text-muted">{s.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Quote card */}
        <a
          href="#contact"
          className="group relative -mx-[clamp(1.25rem,3.5vw,2.75rem)] flex flex-col bg-gradient-to-b from-red-deep via-[#4a0509] to-[#1a0204] p-10 lg:mx-0"
        >
          <Quote className="size-12 fill-red text-red" aria-hidden />
          <p className="mt-8 text-xl leading-snug">
            Good software isn&apos;t just code that runs. It&apos;s a product that works for the people using
            it.
          </p>
          <p className="font-script mt-6 text-5xl text-white/90">{profile.firstName}</p>
          <div className="mt-auto pt-16">
            <p className="label leading-relaxed transition-colors group-hover:text-white">
              Let&apos;s build something
              <br />
              great together.
            </p>
            <Sparkle className="mt-4 size-4 fill-red text-red" aria-hidden />
          </div>
        </a>
      </div>
    </section>
  );
}

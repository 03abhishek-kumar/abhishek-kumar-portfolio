import { ArrowRight, Mail, MapPin, Sparkle } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/brand";
import { profile } from "@/content/profile";
import { LocalTime } from "@/components/ui/LocalTime";

const channels = [
  { Icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { Icon: Github, label: `github.com/${profile.githubUsername}`, href: profile.socials.github },
  { Icon: Linkedin, label: "linkedin.com/in/03abhishek-kumar", href: profile.socials.linkedin },
  { Icon: MapPin, label: profile.location },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-4">
      <div className="wrap grid gap-14 py-16 md:py-20 lg:grid-cols-[1fr_1.2fr_0.9fr] lg:items-center">
        <div>
          <h2 className="display flex items-start gap-3 text-[clamp(2.5rem,5vw,3.75rem)] leading-[0.95]">
            Let&apos;s work
            <br />
            together
            <Sparkle className="mt-2 size-6 shrink-0 fill-red text-red" aria-hidden />
          </h2>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
            Open to internships, collaborations and interesting problems. The fastest way to reach me is
            email.
          </p>
          <a href={`mailto:${profile.email}`} className="group mt-8 inline-flex items-center gap-4">
            <span className="grid size-11 place-items-center rounded-full border border-red transition-colors group-hover:bg-red">
              <ArrowRight className="size-4 text-red transition-colors group-hover:text-white" aria-hidden />
            </span>
            <span className="label text-red">Say hello</span>
          </a>
        </div>

        <ul>
          {channels.map(({ Icon, label, href }) => {
            const inner = (
              <>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-red">
                  <Icon className="size-4 text-red" aria-hidden />
                </span>
                <span className="truncate text-sm transition-colors group-hover:text-red">{label}</span>
              </>
            );
            return (
              <li key={label} className="border-b border-line last:border-b-0">
                {href ? (
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group flex items-center gap-5 py-3.5"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="group flex items-center gap-5 py-3.5">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Status card */}
        <div className="border border-line bg-panel p-7">
          <p className="label flex items-center gap-2 text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-red opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-red" />
            </span>
            Currently
          </p>
          <p className="display mt-4 text-3xl leading-none">{profile.currently}</p>
          <p className="label mt-6 text-muted">
            <LocalTime timeZone={profile.timezone} label="Bengaluru" />
          </p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap label flex flex-col gap-2 py-6 text-muted sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <a href="#top" className="transition-colors hover:text-fg">
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}

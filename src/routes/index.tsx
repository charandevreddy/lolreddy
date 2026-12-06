import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import heroPhoto from "@/assets/charan_smiling_portrait.jpeg.asset.json";
import { Button } from "@/components/ui/button";
import aboutPhoto from "@/assets/charan_beach.jpeg.asset.json";
import resume from "@/assets/charan_dev_resume_2026.pdf.asset.json";
import { SideNav, BottomNav, ScrollProgress, useActiveSection } from "@/components/portfolio/SideNav";
import { SectionHeader, Display, UnderlineLink, PillLink } from "@/components/portfolio/ui";
import { socials, timeline, certifications, blogUrl } from "@/components/portfolio/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Charan Dev Reddy — Cybersecurity Engineer @ Cognizant" },
      { name: "description", content: "Cybersecurity engineer guarding networks at Cognizant. FC Barcelona fan, CTF addict, RHCSA & PCNSA certified. Based in Hyderabad." },
      { property: "og:title", content: "Charan Dev Reddy — Cybersecurity Engineer" },
      { property: "og:description", content: "Firewalls by day, CTFs by night. Work, timeline, certifications and writing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const shell = "mx-auto w-full max-w-5xl px-6 lg:pr-72 lg:pl-16 xl:max-w-7xl";

function Home() {
  const active = useActiveSection();
  return (
    <div className="relative min-h-screen overflow-x-hidden pb-24 lg:pb-0">
      <ScrollProgress />
      <header className="fixed left-0 top-0 z-30 w-full bg-background/60 px-6 py-5 backdrop-blur-sm lg:bg-transparent lg:px-10 lg:backdrop-blur-none">
        <a href="#home" className="font-display text-2xl tracking-tight">Charan Dev Reddy</a>
      </header>
      <SideNav active={active} />
      <BottomNav active={active} />

      <main>
        <Hero />
        <About />
        <Timeline />
        <Work />
        <Blogs />
        <Connect />
      </main>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen pt-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden justify-between px-10 pt-16 lg:flex">
        <p className="font-mono-label mt-2 flex items-center gap-2 text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden />
          Cybersecurity engineer @ Cognizant
        </p>
        <p className="font-mono-label mr-72 mt-6 text-foreground">Based in Hyderabad, India</p>
      </div>

      <div className={`${shell} relative`}>
        <div className="absolute left-6 top-[12rem] hidden lg:left-0 lg:block">
          <p className="font-mono-label font-bold text-ember">01 / Presence</p>
          <p className="mt-8 text-ember">+</p>
          <ul className="font-mono-label mt-4 space-y-2 text-foreground/90">
            <li>Network security</li>
            <li>Firewalls &amp; proxies</li>
            <li>Capture the flag</li>
            <li>Visca Barça</li>
          </ul>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="relative h-[22rem] w-[18rem] sm:h-[26rem] sm:w-[21rem]">
            <img
              src={heroPhoto.url}
              alt="Charan Dev Reddy"
              fetchPriority="high"
              className="portrait-fade h-full w-full object-cover grayscale"
            />
            <p className="font-mono-label absolute inset-x-0 bottom-6 text-foreground/80">Firewalls by day · CTFs by night</p>
          </div>
          <h1 className="relative -mt-4 whitespace-nowrap leading-none">
            <span className="heading-solid inline text-3xl sm:text-5xl lg:text-6xl xl:text-7xl">Charan Dev</span>{" "}
            <span className="font-display glow-text shine-text inline text-3xl italic sm:text-5xl lg:text-6xl xl:text-7xl">Reddy</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/90 sm:text-lg">
            Cybersecurity engineer guarding networks at Cognizant, one firewall rule at a time. FC Barcelona fan, CTF addict,
            and RHCSA &amp; PCNSA certified. Playing a CTF in Hyderabad? Count me in.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <PillLink href="#about" external={false}>
              Get to know me <ArrowDown className="h-4 w-4" aria-hidden />
            </PillLink>
            <a href="#connect" className="border-b border-foreground pb-0.5 text-sm font-medium hover:border-ember hover:text-ember">
              Start a conversation
            </a>
          </div>
        </div>

        <p className="font-mono-label mt-16 border-l-2 border-ember pl-3 text-foreground/80">
          Scroll to discover <ArrowDown className="inline h-3 w-3" aria-hidden />
        </p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="pt-24">
      <div className={shell}>
        <SectionHeader index="02" label="The person behind the work" right="Hyderabad, India" />
        <div className="mt-16 grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-start">
          <figure className="group relative overflow-hidden rounded-3xl md:mt-40">
            <img
              src={aboutPhoto.url}
              alt="Charan by the sea in an FC Barcelona shirt"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-[50%_85%] grayscale transition-all duration-700 group-hover:grayscale-0"
            />
            <figcaption className="font-mono-label absolute inset-x-0 bottom-0 bg-linear-to-t from-background/80 to-transparent p-5 text-foreground">
              Fig. 01 &nbsp; Hover for colour · Visca Barça
            </figcaption>
          </figure>
          <div>
            <Display firstLine="Graduated." className="text-4xl sm:text-5xl">
              Now guarding
              <br />
              networks.
            </Display>
            <p className="mt-10 text-lg leading-relaxed">
              Hey! I'm Charan Dev Reddy, a Cybersecurity Engineer at Cognizant. My days are all about network security:
              firewalls, proxy services, and making sure only the right packets get through. 🔥🧱
            </p>
            <p className="mt-6 leading-relaxed text-foreground/90">
              I grew up in Hyderabad, did my schooling at Shantiniketan Vidyalaya, and recently passed out of Sathyabama
              Institute in Chennai with a B.E. in Computer Science and Engineering (Cybersecurity) and an 8.4 GPA.
            </p>
            <p className="mt-6 leading-relaxed text-foreground/90">
              Off the clock: a die-hard FC Barcelona fan 🔵🔴, still hopelessly hooked on CTFs, and always up for a new
              challenge. If anyone in Hyderabad is putting a CTF team together, ping me. I'm in. 🚩
            </p>
          </div>
        </div>

        <div className="mt-24 flex flex-wrap justify-center gap-8">
          {socials.map((s) => (
            <UnderlineLink key={s.label} href={s.href}>{s.label}</UnderlineLink>
          ))}
        </div>

        <div className="chrome mt-16 grid rounded-3xl md:grid-cols-3">
          {[
            ["Defend", "Firewalls and proxy services at Cognizant. Keeping networks tight and traffic honest."],
            ["Break", "CTFs, Linux and network security. Finding the gaps before someone else does."],
            ["Share", "Talks, sessions and writing. Helping more people get into security."],
          ].map(([t, d], i) => (
            <div key={t} className="border-border p-8 not-last:border-b md:not-last:border-r md:not-last:border-b-0">
              <p className="font-mono text-xs text-foreground/80">0{i + 1} / 03</p>
              <h3 className="font-display mt-6 text-4xl italic shine-text">{t}</h3>
              <p className="mt-4 leading-relaxed text-foreground/90">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const [activeTitle, setActiveTitle] = useState<string | null>(null);
  return (
    <section className="pt-32">
      <div className={shell}>
        <SectionHeader index="02" label="Timeline" right="A journey in motion" />
        <Display firstLine="Started with code." className="mt-16 text-4xl sm:text-5xl">
          Kept asking why.
        </Display>
        <div className="mt-16">
          {timeline.map((y) => (
            <div key={y.year} className="grid gap-6 border-t border-hairline py-12 md:grid-cols-[14rem_minmax(0,1fr)]">
              <p className="font-display text-7xl shine-text">{y.year}</p>
              <ul className="space-y-8">
                {y.items.map((it) => (
                  <li key={it.title} className="timeline-item grid grid-cols-[3rem_minmax(0,1fr)] gap-4" data-active={activeTitle === it.title}>
                    <span className="timeline-marker mt-4 h-px w-6 bg-foreground" aria-hidden />
                    <div>
                      <h3>
                        <Button variant="ghost" aria-pressed={activeTitle === it.title} onClick={() => setActiveTitle(activeTitle === it.title ? null : it.title)} className="font-display shine-text h-auto w-full justify-start rounded-none p-0 text-left text-3xl font-normal whitespace-normal italic hover:bg-transparent hover:text-transparent">
                          {it.title}
                        </Button>
                      </h3>
                      <p className="mt-2 leading-relaxed text-foreground/90">{it.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="pt-24">
      <div className={shell}>
        <SectionHeader index="03" label="The work" right="Numbers & proof" />
        <div className="chrome mt-16 grid overflow-hidden rounded-3xl md:grid-cols-2">
          <div className="border-b border-border p-8 md:border-r md:border-b-0">
            <p className="font-display text-7xl shine-text">03</p>
            <p className="font-mono-label mt-4 font-bold text-ember">Certifications</p>
            <p className="mt-3">RHCSA · Palo Alto PCNSA · Zscaler EDU-200</p>
          </div>
          <div className="p-8">
            <p className="font-display text-7xl shine-text">02</p>
            <p className="font-mono-label mt-4 font-bold text-ember">CTF podiums</p>
            <p className="mt-3">2nd at UBERTech CTF · 3rd at SIST CTF, and counting</p>
          </div>
        </div>

        <div className="mt-32">
          <SectionHeader index="03" label="Credentials" right="Verified & on record" />
          <div className="mt-16 grid gap-10 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)]">
            <Display firstLine="Certified." className="text-4xl md:sticky md:top-28 md:self-start sm:text-5xl">
              Three times over.
            </Display>
            <div className="space-y-6">
              {certifications.map((c) => (
                <article key={c.title} className="chrome rounded-3xl p-8">
                  <p className="font-mono-label text-foreground/80">{c.tag}</p>
                  <h3 className="font-display mt-4 pr-12 text-3xl italic leading-tight shine-text">{c.title}</h3>
                  <p className="mt-5 leading-relaxed text-foreground/90">{c.body}</p>
                  {c.url && (
                    <>
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${c.title} credential`}
                        className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full border border-border hover:border-ember hover:text-ember"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </a>
                      <div className="mt-6"><UnderlineLink href={c.url}>Verify credential</UnderlineLink></div>
                    </>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Blogs() {
  return (
    <section id="blogs" className="pt-32">
      <div className={shell}>
        <SectionHeader index="04" label="Blogs & resume" right="Words & paper" />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <article className="chrome rounded-3xl p-8">
            <p className="font-mono-label font-bold text-foreground/80">Medium / Blogs</p>
            <h3 className="mt-5 text-3xl"><span className="heading-solid block">Thoughts,</span><span className="font-display glow-text shine-text block text-4xl italic">written down.</span></h3>
            <p className="mt-4 text-foreground/90">Notes on security, life and everything in between, in long form.</p>
            <div className="mt-10"><PillLink href={blogUrl}>Read the blog <ArrowUpRight className="h-4 w-4" aria-hidden /></PillLink></div>
          </article>
          <article className="chrome rounded-3xl p-8">
            <p className="font-mono-label font-bold text-foreground/80">Resume / PDF</p>
            <h3 className="mt-5 text-3xl"><span className="heading-solid block">The whole story,</span><span className="font-display glow-text shine-text block text-4xl italic">on one page.</span></h3>
            <p className="mt-4 text-foreground/90">Experience, skills and certifications in one place.</p>
            <div className="mt-10"><PillLink href={resume.url} solid>Open resume <ArrowUpRight className="h-4 w-4" aria-hidden /></PillLink></div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Connect() {
  return (
    <section id="connect" className="relative flex min-h-screen flex-col justify-between pt-40">
      <div
        className="pointer-events-none absolute right-[18%] top-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle_at_35%_35%,oklch(0.85_0.02_270/45%),oklch(0.35_0.04_280/25%)_45%,transparent_70%)] blur-2xl"
        aria-hidden
      />
      <div className={`${shell} relative`}>
        <p className="font-mono-label text-foreground/80">Open to meaningful conversations</p>
        <Display firstLine="Something great" className="mt-8 text-4xl sm:text-5xl">
          starts with a hello.
        </Display>
        <div className="mt-12">
          {socials[0] && <PillLink href={socials[0].href} solid>Let's connect <ArrowUpRight className="h-4 w-4" aria-hidden /></PillLink>}
        </div>
      </div>
      <footer className={`${shell} relative mt-24 pb-10`}>
        <div className="grid gap-8 border-t border-hairline pt-10 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <div>
            <p className="font-display text-4xl tracking-tight">Charan Dev Reddy.</p>
            <p className="font-mono-label mt-6 text-foreground/70">© 2026 Charan Dev Reddy</p>
          </div>
          <div>
            <div className="flex flex-wrap gap-6">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="border-b border-foreground text-sm font-semibold hover:border-ember hover:text-ember">
                  {s.label}
                </a>
              ))}
            </div>
            <p className="font-mono-label mt-6 text-foreground/70">Built with intent. Always evolving.</p>
          </div>
        </div>
      </footer>
    </section>
  );
}

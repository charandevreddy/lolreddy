import { useEffect, useState } from "react";
import { sections } from "./data";

export function useActiveSection() {
  const [active, setActive] = useState<string>("home");
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return active;
}

export function SideNav({ active }: { active: string }) {
  const idx = sections.findIndex((s) => s.id === active);
  return (
    <nav aria-label="Sections" className="glass fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 rounded-2xl py-4 pl-5 pr-4 lg:block">
      <div className="absolute right-3 top-4 bottom-4 w-px bg-hairline" aria-hidden>
        <div
          className="w-px bg-ember transition-all duration-500"
          style={{ height: `${((idx + 1) / sections.length) * 100}%` }}
        />
      </div>
      <ul className="space-y-2 pr-4">
        {sections.map((s, i) => {
          const on = s.id === active;
          return (
            <li key={s.id}>
              <a href={`#${s.id}`} className="group flex items-center gap-4 py-1" aria-current={on ? "true" : undefined}>
                <span className={`font-mono text-[0.65rem] font-bold ${on ? "text-ember" : "text-muted-foreground"}`}>
                  0{i + 1}
                </span>
                <span
                  className={`font-display min-w-32 text-xl tracking-tight transition-colors ${
                    on ? "italic text-foreground" : "text-foreground/80 group-hover:text-foreground"
                  }`}
                >
                  {s.label}
                </span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${on ? "bg-ember shadow-[0_0_10px] shadow-ember" : "border border-muted-foreground"}`}
                  aria-hidden
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

const short: Record<string, string> = { home: "Home", about: "About", work: "Work", blogs: "Blogs", connect: "Connect" };

export function BottomNav({ active }: { active: string }) {
  return (
    <nav aria-label="Sections" className="glass fixed inset-x-3 bottom-4 z-40 mx-auto flex max-w-md items-center justify-between rounded-full p-1.5 lg:hidden">
      {sections.map((s) => {
        const on = s.id === active;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={on ? "true" : undefined}
            className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
              on ? "bg-primary text-primary-foreground" : "text-foreground/85 hover:text-foreground"
            }`}
          >
            {short[s.id]}
          </a>
        );
      })}
    </nav>
  );
}

export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? window.scrollY / h : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return <div className="fixed left-0 top-0 z-50 h-0.5 bg-ember" style={{ width: `${p * 100}%` }} aria-hidden />;
}

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function SectionHeader({ index, label, right }: { index: string; label: string; right: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-hairline pt-6">
      <p className="font-mono-label flex items-center gap-3 text-foreground">
        <span className="inline-block h-2 w-2 bg-ember" aria-hidden />
        {index} / {label}
      </p>
      <p className="font-mono-label hidden text-foreground sm:block">{right}</p>
    </div>
  );
}

export function Display({ firstLine, children, className = "" }: { firstLine: string; children: ReactNode; className?: string }) {
  return (
    <h2 className={`leading-[1.05] ${className}`}>
      <span className="heading-solid block">{firstLine}</span>
      <span className="font-display glow-text shine-text block italic">{children}</span>
    </h2>
  );
}

export function UnderlineLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 border-b border-foreground/70 pb-0.5 text-sm font-medium transition-colors hover:border-ember hover:text-ember"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
    </a>
  );
}

export function PillLink({ href, children, solid = false, external = true }: { href: string; children: ReactNode; solid?: boolean; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium transition-all hover:scale-[0.97] ${
        solid
          ? "bg-primary text-primary-foreground shadow-[0_0_40px_-6px] shadow-primary/60"
          : "border border-border bg-secondary/40 text-foreground hover:border-foreground"
      }`}
    >
      {children}
    </a>
  );
}

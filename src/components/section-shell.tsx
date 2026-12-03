import type { ReactNode } from "react";
import { Menu } from "@/components/menu";

export function SectionShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--paper)]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-5 py-4 md:px-8">
          <a href="/" className="flex items-center gap-3" aria-label="Renuka Reddy Pasam, home">
            <span className="signal-dot h-2.5 w-2.5 rounded-full bg-[var(--signal)]" />
            <span className="font-serif text-xl tracking-tight md:text-2xl">Renuka Reddy Pasam<span className="text-[var(--signal)]">.</span></span>
          </a>
          <Menu />
        </div>
      </header>

      <main className="mx-auto max-w-[1120px] px-5 pb-24 md:px-8">
        <section className="relative overflow-hidden pb-14 pt-20 md:pb-20 md:pt-28">
          <div className="hero-orbit pointer-events-none absolute -right-28 -top-16 h-[420px] w-[420px] rounded-full opacity-70" />
          <div className="relative max-w-4xl">
            <p className="flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase text-[var(--signal)]">
              <span className="h-px w-10 bg-[var(--signal)]" />{eyebrow}
            </p>
            <h1 className="mt-6 max-w-4xl font-serif text-6xl leading-[0.9] tracking-[-0.045em] md:text-8xl">{title}</h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--muted)] md:text-xl">{intro}</p>
          </div>
        </section>
        {children}
      </main>

      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-4 px-5 py-8 text-sm text-[var(--muted)] md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Renuka Reddy Pasam</p>
          <a href="/" className="hover:text-[var(--signal)]">Back to overview ↗</a>
        </div>
      </footer>
    </div>
  );
}

export function DataCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <article className="rounded-[28px] border border-[var(--line)] bg-[var(--card)] p-6 transition-colors hover:border-[var(--signal)]/50 md:p-8">
      <p className="text-[11px] tracking-[0.2em] uppercase text-[var(--signal)]">{label}</p>
      <div className="mt-5">{children}</div>
    </article>
  );
}

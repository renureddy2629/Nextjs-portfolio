"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/education", label: "Education" },
  { href: "/contact", label: "Contact" },
];

export function Menu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="relative">
      <nav className="hidden items-center gap-6 md:flex" aria-label="Site">
        {links.map((link) => {
          const active = pathname === link.href;
          return <a key={link.href} href={link.href} className={`border-b-2 pb-1 text-xs tracking-[0.16em] uppercase transition-colors ${active ? "border-[var(--signal)] text-[var(--signal)]" : "border-transparent text-[var(--muted)] hover:border-[var(--signal)] hover:text-[var(--signal)]"}`}>{link.label}</a>;
        })}
      </nav>
      <button
        type="button"
        className="rounded-full border border-[var(--line)] px-4 py-2 text-xs tracking-[0.22em] uppercase transition-colors hover:border-[var(--signal)] hover:text-[var(--signal)] md:hidden"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((current) => !current)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <div id="site-menu" className="absolute right-0 top-12 z-50 min-w-56 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-3 shadow-2xl md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile site">
            {links.map((link) => {
              const active = pathname === link.href;
              return <a key={link.href} href={link.href} onClick={() => setOpen(false)} className={`rounded-xl px-4 py-3 text-sm transition-colors ${active ? "bg-[var(--signal)] text-[var(--signal-ink)]" : "text-[var(--ink)] hover:bg-[var(--panel)] hover:text-[var(--signal)]"}`}>{link.label}</a>;
            })}
          </nav>
        </div>
      )}
    </div>
  );
}

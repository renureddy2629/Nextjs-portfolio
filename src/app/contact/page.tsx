import { DataCard, SectionShell } from "@/components/section-shell";

export default function ContactPage() {
  return <SectionShell eyebrow="Contact / Start a conversation" title="Let’s work together." intro="Have a release to steady, a framework to scale, or a quality system that needs an owner? I’d love to hear about it.">
    <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]"><DataCard label="Email"><a className="break-all font-serif text-3xl text-[var(--signal)] hover:underline md:text-4xl" href="mailto:pasamrenuka986@gmail.com">pasamrenuka986@gmail.com</a><p className="mt-5 text-sm text-[var(--muted)]">Usually the fastest route to me.</p></DataCard><DataCard label="Elsewhere"><div className="space-y-4 text-sm"><p>Tempe, AZ 85283</p><p><a href="tel:+17793022692" className="hover:text-[var(--signal)]">(779) 302-2692</a></p><a href="https://www.linkedin.com/in/renukapasam/" target="_blank" rel="noopener noreferrer" className="block hover:text-[var(--signal)]">LinkedIn ↗</a></div></DataCard></div>
  </SectionShell>;
}

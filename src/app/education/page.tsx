import { DataCard, SectionShell } from "@/components/section-shell";

export default function EducationPage() {
  return <SectionShell eyebrow="Education / Foundation" title="Curiosity is part of the toolkit." intro="A computer science foundation shaped by systems thinking, debugging, and the habit of asking what happens next.">
    <div className="grid gap-4 md:grid-cols-2"><DataCard label="01 / Graduate study"><h2 className="font-serif text-4xl">Master of Science</h2><p className="mt-3 text-lg text-[var(--signal)]">Computer Science</p><p className="mt-2 text-sm text-[var(--muted)]">Northern Illinois University<br />DeKalb, IL</p></DataCard><DataCard label="02 / Undergraduate study"><h2 className="font-serif text-4xl">Bachelor of Technology</h2><p className="mt-3 text-lg text-[var(--signal)]">Computer Science</p><p className="mt-2 text-sm text-[var(--muted)]">Vignan University<br />India</p></DataCard></div>
  </SectionShell>;
}

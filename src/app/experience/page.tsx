import { DataCard, SectionShell } from "@/components/section-shell";

const roles = [["Senior QA Engineer", "Gen Digital Inc", "Apr 2025 – Present"], ["Software Development Engineer in Test", "Principal Healthcare", "Jan 2023 – Mar 2025"], ["QA / Selenium Automation Tester", "Cognizant", "Sep 2020 – Jul 2022"], ["QA Engineer – SDET", "Omega Healthcare", "Jun 2019 – Aug 2020"]];

export default function ExperiencePage() {
  return <SectionShell eyebrow="Experience / 2019 — present" title="The work behind the signal." intro="A progression from building coverage to owning the complete quality system around enterprise releases.">
    <div className="space-y-4">{roles.map(([title, company, dates], index) => <DataCard key={title} label={`0${index + 1} / ${dates}`}><div className="grid gap-4 md:grid-cols-[1fr_1.2fr] md:items-start"><div><h2 className="font-serif text-3xl tracking-tight md:text-4xl">{title}</h2><p className="mt-2 text-[var(--signal)]">{company}</p></div><p className="text-sm leading-relaxed text-[var(--muted)]">{index === 0 ? "Sole QA engineer across Android, iOS, and macOS. Lead mobile, desktop, checkout, e-store, observability, automation, and release confidence." : index === 1 ? "Built automation frameworks from scratch for Guidewire Policy Center and Datahub, cutting regression execution time by 60%." : index === 2 ? "Expanded mobile and API coverage with Appium, Cucumber, REST Assured, SoapUI, Postman, Selenium Grid, and Jenkins." : "Designed a hybrid automation framework and increased test coverage by 40% across healthcare reporting applications."}</p></div></DataCard>)}</div>
  </SectionShell>;
}

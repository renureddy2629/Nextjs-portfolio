import { DataCard, SectionShell } from "@/components/section-shell";

export default function WorkPage() {
  return <SectionShell eyebrow="Selected work / Gen Digital" title="Three platforms. One QA owner." intro="I cover the release surface from mobile to desktop, then follow the customer journey through checkout, activation, renewal, and refunds.">
    <div className="grid gap-4 md:grid-cols-2">
      <DataCard label="Platforms"><div className="grid grid-cols-3 gap-2">{["Android", "iOS", "macOS"].map((item) => <div key={item} className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4"><p className="font-serif text-2xl">{item}</p><p className="mt-1 text-xs text-[var(--muted)]">Owned surface</p></div>)}</div></DataCard>
      <DataCard label="Product lines"><div className="flex flex-wrap gap-2">{["Norton", "Avast", "Avira", "AVG"].map((item) => <span key={item} className="rounded-full border border-[var(--line)] px-4 py-2 text-sm">{item}</span>)}</div><p className="mt-6 text-sm leading-relaxed text-[var(--muted)]">UI regression and purchase journeys across web and in-app e-store experiences.</p></DataCard>
      <DataCard label="The journey"><ol className="grid gap-2 sm:grid-cols-5">{["Cart", "Payment", "Activation", "Renewal", "Refunds"].map((item, index) => <li key={item} className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-3"><span className="font-serif text-xl text-[var(--signal)]">0{index + 1}</span><p className="mt-2 text-sm">{item}</p></li>)}</ol></DataCard>
      <DataCard label="Release signal"><p className="font-serif text-5xl text-[var(--signal)]">01 → 03</p><p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">One QA owner connects the build, the device, and the customer-facing outcome.</p></DataCard>
    </div>
  </SectionShell>;
}

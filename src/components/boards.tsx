"use client";

import { useEffect, useState } from "react";

const steps = [
  {
    id: "cart",
    label: "Cart",
    detail: "Opening step of the purchase journey, checked on web and in-app e-store.",
  },
  {
    id: "payment",
    label: "Payment",
    detail: "Payment is part of the checkout regression across Norton, Avast, Avira, and AVG.",
  },
  {
    id: "activation",
    label: "Activation",
    detail: "Subscription activation is validated before a purchase is considered done.",
  },
  {
    id: "renewal",
    label: "Auto-renewal",
    detail: "Renewal is covered with the rest of the subscription flow, not as a separate afterthought.",
  },
  {
    id: "refund",
    label: "Refunds",
    detail: "Refunds close the journey I own, on both web and in-app e-store.",
  },
];

const products = ["Norton", "Avast", "Avira", "AVG"];

export function CheckoutBoard() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [product, setProduct] = useState(products[0]);

  useEffect(() => {
    if (paused) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % steps.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const active = steps[index];

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] tracking-[0.18em] uppercase text-[var(--muted)]">Checkout scope</p>
        <div className="flex flex-wrap justify-end gap-1">
          {products.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setProduct(name)}
              className={`rounded-full px-2.5 py-1 text-[11px] ${
                product === name ? "bg-[var(--ink)] text-[var(--paper)]" : "bg-[var(--chip)] text-[var(--ink)]"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <ol className="space-y-2">
        {steps.map((step, stepIndex) => {
          const selected = stepIndex === index;
          return (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => {
                  setPaused(true);
                  setIndex(stepIndex);
                }}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left ${
                  selected
                    ? "border-[var(--ink)] bg-[var(--panel)]"
                    : "border-[var(--line)] bg-transparent"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="font-serif text-lg tabular-nums">{String(stepIndex + 1).padStart(2, "0")}</span>
                  <span>{step.label}</span>
                </span>
                <span className="text-[11px] tracking-[0.14em] uppercase text-[var(--muted)]">
                  {selected ? "In focus" : "Owned"}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-auto text-sm leading-relaxed text-[var(--muted)]">
        <span className="text-[var(--ink)]">{product}.</span> {active.detail}
      </p>
    </div>
  );
}

const platforms = [
  {
    id: "iOS",
    title: "iOS",
    points: ["Functional, regression, and device compatibility", "Real devices and cloud device farms", "In-app e-store alongside web checkout"],
  },
  {
    id: "Android",
    title: "Android",
    points: ["Functional, regression, and device compatibility", "Real devices and cloud device farms", "Same purchase journey as iOS"],
  },
  {
    id: "macOS",
    title: "macOS",
    points: ["Installation, upgrade, and uninstallation", "Subscription flows on supported macOS versions", "Desktop coverage next to mobile"],
  },
];

export function PlatformBoard() {
  const [active, setActive] = useState(platforms[0].id);
  const current = platforms.find((platform) => platform.id === active) ?? platforms[0];

  return (
    <div className="grid h-full gap-4 sm:grid-cols-[160px_1fr]">
      <div className="flex gap-2 sm:flex-col">
        {platforms.map((platform) => (
          <button
            key={platform.id}
            type="button"
            onClick={() => setActive(platform.id)}
            className={`rounded-xl border px-3 py-3 text-left font-serif text-2xl ${
              active === platform.id
                ? "border-[var(--ink)] bg-[var(--panel)]"
                : "border-[var(--line)]"
            }`}
          >
            {platform.title}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-4">
        <p className="text-[11px] tracking-[0.18em] uppercase text-[var(--muted)]">Only tester on all three</p>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed">
          {current.points.map((point) => (
            <li key={point} className="border-b border-[var(--line)] pb-3 last:border-0 last:pb-0">
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import { site } from "@/data/site";
import Reveal from "./Reveal";

const features = ["Dusting", "Floors", "Kitchen", "Bathroom", "Windows", "Appliances"];
const included = [2, 4, 6]; // Basic, Standard, Premium
const notes = ["For a quick refresh", "For regular family homes", "For a complete deep shine"];
const plans = [
    { label: "One-time", off: 0 },
    { label: "Monthly", off: 10 },
    { label: "Weekly", off: 20 },
];

export default function Packages() {
    const [freq, setFreq] = useState(0);

    return (
        <section id="packages" className="bg-white px-4 py-14 text-[#12302f] sm:px-6 sm:py-20">
            <div className="mx-auto max-w-6xl text-center">
                <p className="text-sm uppercase tracking-[0.3em] text-brand">Packages</p>
                <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-[family-name:var(--font-head)]">Choose your shine</h2>

                <div className="mx-auto mt-8 flex w-full max-w-sm gap-1 rounded-full bg-emerald-50 p-1">
                    {plans.map((p, i) => (
                        <button key={p.label} aria-pressed={freq === i} onClick={() => setFreq(i)}
                                className={`flex-1 rounded-full px-1 py-2.5 text-xs font-semibold transition sm:text-sm ${freq === i ? "bg-brand text-white shadow-lg" : "text-brand"}`}>
                            {p.label}
                            {p.off > 0 && <span className="ml-1 text-xs opacity-70">-{p.off}%</span>}
                        </button>
                    ))}
                </div>

                <div className="mx-auto mt-14 grid max-w-md gap-8 text-left lg:max-w-none lg:grid-cols-3 lg:gap-6">
                    {site.packages.map((p, i) => {
                        const popular = i === 1;
                        const price = Math.round(Number(p.price.replace(/\D/g, "")) * (1 - plans[freq].off / 100));
                        return (
                            <Reveal key={p.name}>
                                <article className={`relative flex h-full flex-col rounded-[2rem] p-6 transition duration-300 hover:-translate-y-2 sm:p-8 ${popular ? "bg-gradient-to-b from-[#0f4c4a] to-[#062c2b] text-white shadow-2xl" : "border border-emerald-100 bg-white shadow-lg hover:shadow-2xl"}`}>
                                    {popular && (
                                        <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-mint px-4 py-1.5 text-xs font-bold text-brand">★ Recommended</span>
                                    )}
                                    <h3 className="text-2xl font-semibold">{p.name}</h3>
                                    <p className="mt-1 text-sm opacity-70">{notes[i]}</p>
                                    <p className="mt-6 text-5xl font-bold xl:text-6xl">
                                        ${price}<span className="text-base font-normal opacity-60"> /visit</span>
                                    </p>

                                    <ul className="my-8 space-y-3 border-t border-current/10 pt-6">
                                        {features.map((f, n) => {
                                            const has = n < included[i];
                                            return (
                                                <li key={f} className={`flex items-center gap-3 ${has ? "" : "opacity-35"}`}>
                          <span aria-hidden="true" className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${has ? "bg-mint text-brand" : "border border-current"}`}>
                            {has ? "✓" : "–"}
                          </span>
                                                    {f}
                                                    {!has && <span className="sr-only">(not included)</span>}
                                                </li>
                                            );
                                        })}
                                    </ul>

                                    <a href="#quote" className={`group mt-auto flex items-center justify-center gap-2 rounded-full py-4 font-semibold transition hover:scale-105 ${popular ? "bg-mint text-brand" : "bg-brand text-white"}`}>
                                        Choose {p.name}
                                        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-1"
                                             fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M5 12h14M13 6l6 6-6 6" />
                                        </svg>
                                    </a>
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
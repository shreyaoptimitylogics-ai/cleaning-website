"use client";
import { useState } from "react";
import { site } from "@/data/site";
import Reveal from "./Reveal";

const photos = [
    "/images/beige-uniformed-kitchen-cleaning-scene.webp",
    "/images/cleaning-team-matching-uniform.webp",
    "/images/garden-worker-sweeping-fallen-leaves.webp",
    "/images/woman-cleaning-bright-window-interior.webp",
];

export default function Services() {
    const [active, setActive] = useState(0);

    return (
        <section id="services" className="bg-[#062c2b] px-4 py-14 text-white sm:px-6 sm:py-24">
            <div className="mx-auto max-w-6xl">
                <p className="text-sm uppercase tracking-[0.3em] text-mint">What we do</p>
                <h2 className="mb-8 mt-2 text-3xl sm:mb-10 sm:text-4xl md:text-5xl font-[family-name:var(--font-head)]">Pick your kind of clean</h2>

                <Reveal>
                    <div className="flex h-[680px] flex-col gap-3 sm:h-[760px] md:h-[500px] md:flex-row lg:h-[600px]">
                        {site.services.map((s, i) => {
                            const open = active === i;
                            return (
                                <article key={s.title} onMouseEnter={() => setActive(i)}
                                         className={`relative min-h-0 min-w-0 overflow-hidden rounded-3xl transition-all duration-700 ease-out ${open ? "flex-[4]" : "flex-1"}`}>
                                    <img src={photos[i]} alt=""
                                         className={`absolute inset-0 h-full w-full object-cover object-top transition duration-700 ${open ? "scale-100" : "scale-110 grayscale"}`} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                                    <button type="button" aria-expanded={open} onClick={() => setActive(i)} onFocus={() => setActive(i)}
                                            className="absolute inset-0 w-full focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-mint">
                                        <span className="sr-only">{s.title}</span>
                                    </button>

                                    <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 sm:p-4 lg:p-5">
                                        <span className="text-sm text-mint">0{i + 1}</span>
                                        <h3 className={`font-semibold ${open ? "text-xl lg:text-2xl" : "text-sm"}`}>{s.title}</h3>
                                        {open && (
                                            <>
                                                <p className="mt-2 text-sm text-white/80 lg:text-base">{s.text}</p>
                                                <a href="#quote" className="group pointer-events-auto mt-4 inline-flex items-center gap-2 rounded-full bg-mint px-5 py-2.5 text-sm font-semibold text-brand">
                                                    Get a quote
                                                    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                                         fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M5 12h14M13 6l6 6-6 6" />
                                                    </svg>
                                                </a>
                                            </>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
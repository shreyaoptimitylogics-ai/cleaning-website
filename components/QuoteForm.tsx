"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { site, images } from "@/data/site";
import { useQuote, setQuote } from "@/app/lib/quote-store";
import { price, money, isCovered } from "@/app/lib/pricing";

export default function QuoteForm() {
    const q = useQuote();
    const { pkg, svc, freq, rooms, base, roomCost, discount, extras, total } = price(q);
    const [display, setDisplay] = useState(total);
    const cur = useRef(total);
    const [conf, setConf] = useState<{ key: string; id: string } | null>(null);
    const key = JSON.stringify(q);
    const confirmed = conf?.key === key ? conf : null; // kuch bhi badla to confirmation hat jata hai

    // counting price animation
    useEffect(() => {
        const o = { v: cur.current };
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const t = gsap.to(o, {
            v: total, duration: reduce ? 0 : 0.6,
            onUpdate: () => { cur.current = o.v; setDisplay(Math.round(o.v)); },
            onComplete: () => { cur.current = total; setDisplay(total); },
        });
        return () => { t.kill(); };
    }, [total]);

    const toggle = (name: string) =>
        setQuote({ added: q.added.includes(name) ? q.added.filter((x) => x !== name) : [...q.added, name] });

    const pill = (on: boolean) =>
        `cursor-pointer disabled:cursor-not-allowed rounded-2xl border px-2 py-3 text-sm transition sm:px-4 ${on ? "border-mint bg-mint text-brand" : "border-white/20 hover:bg-white/10"}`;
    const heading = "mb-4 mt-10 text-lg font-semibold";
    const row = "flex justify-between gap-3";

    return (
        <section id="quote" className="bg-gradient-to-br from-[#0f4c4a] to-[#031c1b] px-4 py-14 text-white sm:px-6 sm:py-24">
            <div className="mx-auto max-w-6xl">
                <h2 className="text-center text-3xl sm:text-4xl md:text-6xl font-[family-name:var(--font-head)]">Build your quote</h2>
                <p className="mt-3 text-center text-white/70">A few quick taps. Watch your price update live.</p>

                <div className="mt-6 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
                    <div className="min-w-0">
                        <h3 className={heading}>1. Choose a service</h3>
                        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                            {site.services.map((s, i) => (
                                <button key={s.title} aria-pressed={q.service === i} onClick={() => setQuote({ service: i })}
                                        className={`relative h-28 cursor-pointer overflow-hidden rounded-2xl text-left transition sm:h-32 ${q.service === i ? "scale-105 ring-4 ring-mint" : "opacity-60 hover:opacity-100"}`}>
                                    <img src={images.services[i]} alt={s.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
                                    <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/90 to-transparent p-3 text-sm font-semibold">{s.title}</span>
                                </button>
                            ))}
                        </div>

                        <h3 className={heading}>2. Pick a package</h3>
                        <div className="grid grid-cols-3 gap-2 sm:gap-3">
                            {svc.packages.map((p, i) => (
                                <button key={`${svc.title}-${p.name}`} aria-pressed={q.plan === i} onClick={() => setQuote({ plan: i })} className={pill(q.plan === i)}>
                                    {p.name}<br /><b>{money(p.price)}</b>
                                </button>
                            ))}
                        </div>

                        <h3 className={heading}>3. {svc.roomLabel}: <span className="text-mint">{rooms}</span></h3>
                        <input type="range" min={1} max={svc.maxRooms} value={rooms} aria-label={`Number of ${svc.roomLabel.toLowerCase()}`}
                               onChange={(e) => setQuote({ rooms: Number(e.target.value) })} className="w-full cursor-pointer accent-[#a7f3d0]" />
                        <p className="mt-2 text-xs text-white/70">First {svc.roomUnit} included. Each extra {svc.roomUnit} adds {money(svc.perRoom)}.</p>

                        <h3 className={heading}>4. How often?</h3>
                        <div className="grid gap-2 sm:gap-3" style={{ gridTemplateColumns: `repeat(${svc.frequencies.length}, minmax(0, 1fr))` }}>
                            {svc.frequencies.map((f, i) => (
                                <button key={f.label} aria-pressed={q.freq === i} onClick={() => setQuote({ freq: i })} className={pill(q.freq === i)}>
                                    {f.label}{f.off > 0 && <><br /><b>−{f.off}%</b></>}
                                </button>
                            ))}
                        </div>

                        <h3 className={heading}>5. Add extras</h3>
                        <div className="flex flex-wrap gap-3">
                            {svc.extras.map((e) => {
                                const inc = isCovered(q.service, q.plan, e.covers);
                                const on = q.added.includes(e.name) && !inc;
                                return (
                                    <button key={e.name} aria-pressed={on} disabled={inc} onClick={() => toggle(e.name)}
                                            className={`${pill(on)} ${inc ? "cursor-not-allowed opacity-60" : ""}`}>
                                        {inc ? `✓ ${e.name} (included in ${pkg.name})` : `${on ? "✓" : "+"} ${e.name} (${money(e.price)})`}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* live bill */}
                    <aside className="h-fit min-w-0 rounded-[2rem] bg-white p-5 text-[#12302f] shadow-[0_0_60px_rgba(167,243,208,.3)] sm:p-8 lg:top-24 lg:mt-10 lg:[@media(min-height:700px)]:sticky">
                        <p className="text-sm uppercase tracking-widest text-brand">Your estimate</p>
                        <ul className="mt-5 space-y-2 border-b border-dashed pb-5 text-sm">
                            <li className={row}><span>{svc.title} · {pkg.name}</span><b>{money(base)}</b></li>
                            <li className={row}><span>{rooms - 1} extra {svc.roomUnit}(s)</span><b>{money(roomCost)}</b></li>
                            {discount > 0 && <li className={`${row} text-brand`}><span>{freq.label} discount (−{freq.off}%)</span><b>−{money(discount)}</b></li>}
                            {extras.map((e) => (
                                <li key={e.name} className={row}><span>{e.name}</span><b>{money(e.price)}</b></li>
                            ))}
                        </ul>
                        <p className="mt-5 flex items-end justify-between">
                            <span>Total</span>
                            <span aria-hidden="true" className="text-4xl font-bold text-brand sm:text-5xl">{money(display)}</span>
                            <span className="sr-only" aria-live="polite">Total {money(total)}</span>
                        </p>
                        <p className="mt-3 text-xs text-gray-600">Final price depends on size and condition. Discounts apply to cleaning, not extras.</p>

                        <button onClick={() => setConf({ key, id: `REQ-${Math.random().toString(36).slice(2, 6).toUpperCase()}` })}
                                className="mt-6 w-full cursor-pointer rounded-full bg-brand py-4 font-semibold text-white transition hover:scale-105">
                            Request a quote ✨
                        </button>
                        <div role="status" aria-live="polite">
                            {confirmed && (
                                <p className="mt-4 rounded-2xl bg-emerald-50 p-4 text-sm">
                                    <b>✓ Quote ready</b> · Ref {confirmed.id}<br />
                                    {svc.title}, {pkg.name}, {freq.label.toLowerCase()}: {money(total)}.
                                </p>
                            )}
                        </div>
                        <p className="mt-4 text-center text-sm [overflow-wrap:anywhere]">{site.phone} · {site.email}</p>
                    </aside>
                </div>
            </div>
        </section>
    );
}
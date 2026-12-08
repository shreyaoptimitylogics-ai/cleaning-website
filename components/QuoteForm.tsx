"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { site, images } from "@/data/site";

// sample prices
const extras = [
    { name: "Inside fridge", price: 15 },
    { name: "Inside oven", price: 20 },
    { name: "Windows", price: 25 },
    { name: "Carpet", price: 30 },
];

export default function QuoteForm() {
    const [service, setService] = useState(0);
    const [plan, setPlan] = useState(1);
    const [rooms, setRooms] = useState(2);
    const [added, setAdded] = useState<string[]>([]);
    const [done, setDone] = useState(false);
    const totalRef = useRef<HTMLSpanElement>(null);
    const shown = useRef({ v: 0 });

    const base = Number(site.packages[plan].price.replace(/\D/g, ""));
    const roomCost = (rooms - 1) * 10;
    const picked = extras.filter((e) => added.includes(e.name));
    const total = base + roomCost + picked.reduce((sum, e) => sum + e.price, 0);

    // counting price animation
    useEffect(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const tween = gsap.to(shown.current, {
            v: total, duration: reduce ? 0 : 0.6,
            onUpdate: () => { if (totalRef.current) totalRef.current.textContent = `$${Math.round(shown.current.v)}`; },
        });
        return () => { tween.kill(); };
    }, [total]);

    useEffect(() => setDone(false), [service, plan, rooms, added]);

    const toggle = (name: string) =>
        setAdded((a) => (a.includes(name) ? a.filter((x) => x !== name) : [...a, name]));

    const pill = (on: boolean) =>
        `rounded-2xl border px-2 py-3 text-sm transition sm:px-4 ${on ? "border-mint bg-mint text-brand" : "border-white/20 hover:bg-white/10"}`;
    const heading = "mb-4 mt-10 text-lg font-semibold";
    const row = "flex justify-between gap-3";

    return (
        <section id="quote" className="bg-gradient-to-br from-[#0f4c4a] to-[#031c1b] px-4 py-14 text-white sm:px-6 sm:py-24">
            <div className="mx-auto max-w-6xl">
                <h2 className="text-center text-3xl sm:text-4xl md:text-6xl font-[family-name:var(--font-head)]">Build your quote</h2>
                <p className="mt-3 text-center text-white/70">Four quick taps. Watch your price update live.</p>

                <div className="mt-6 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
                    <div className="min-w-0">
                        <h3 className={heading}>1. Choose a service</h3>
                        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                            {site.services.map((s, i) => (
                                <button key={s.title} aria-pressed={service === i} onClick={() => setService(i)}
                                        className={`relative h-28 overflow-hidden rounded-2xl text-left transition sm:h-32 ${service === i ? "scale-105 ring-4 ring-mint" : "opacity-60 hover:opacity-100"}`}>
                                    <img src={images.services[i]} alt="" className="absolute inset-0 h-full w-full object-cover" />
                                    <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/90 to-transparent p-3 text-sm font-semibold">{s.title}</span>
                                </button>
                            ))}
                        </div>

                        <h3 className={heading}>2. Pick a package</h3>
                        <div className="grid grid-cols-3 gap-2 sm:gap-3">
                            {site.packages.map((p, i) => (
                                <button key={p.name} aria-pressed={plan === i} onClick={() => setPlan(i)} className={pill(plan === i)}>
                                    {p.name}<br /><b>{p.price}</b>
                                </button>
                            ))}
                        </div>

                        <h3 className={heading}>3. Rooms: <span className="text-mint">{rooms}</span></h3>
                        <input type="range" min={1} max={8} value={rooms} aria-label="Number of rooms"
                               onChange={(e) => setRooms(Number(e.target.value))} className="w-full accent-[#a7f3d0]" />

                        <h3 className={heading}>4. Add extras</h3>
                        <div className="flex flex-wrap gap-3">
                            {extras.map((e) => (
                                <button key={e.name} aria-pressed={added.includes(e.name)} onClick={() => toggle(e.name)} className={pill(added.includes(e.name))}>
                                    {added.includes(e.name) ? "✓" : "+"} {e.name} (${e.price})
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* live bill */}
                    <aside className="h-fit min-w-0 rounded-[2rem] bg-white p-5 text-[#12302f] shadow-[0_0_60px_rgba(167,243,208,.3)] sm:p-8 lg:top-24 lg:mt-10 lg:[@media(min-height:700px)]:sticky">
                        <p className="text-sm uppercase tracking-widest text-brand">Your sample estimate</p>
                        <ul className="mt-5 space-y-2 border-b border-dashed pb-5 text-sm">
                            <li className={row}><span>{site.services[service].title} · {site.packages[plan].name}</span><b>${base}</b></li>
                            <li className={row}><span>{rooms} room(s)</span><b>${roomCost}</b></li>
                            {picked.map((e) => (
                                <li key={e.name} className={row}><span>{e.name}</span><b>${e.price}</b></li>
                            ))}
                        </ul>
                        <p className="mt-5 flex items-end justify-between">
                            <span>Total</span>
                            <span ref={totalRef} className="text-4xl font-bold text-brand sm:text-5xl">$0</span>
                        </p>
                        <button onClick={() => setDone(true)} className="mt-6 w-full rounded-full bg-brand py-4 font-semibold text-white transition hover:scale-105">
                            {done ? "✓ Quote ready!" : "Request Quote ✨"}
                        </button>
                        <p className="mt-4 text-center text-sm [overflow-wrap:anywhere]">{site.phone} · {site.email}</p>
                    </aside>
                </div>
            </div>
        </section>
    );
}
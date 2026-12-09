"use client";
import { site } from "@/data/site";
import { useQuote, setQuote } from "@/app/lib/quote-store";
import { money, discounted } from "@/app/lib/pricing";
import Reveal from "./Reveal";

export default function Packages() {
    const { freq, service } = useQuote();
    const svc = site.services[service] ?? site.services[0];
    const activeFreq = svc.frequencies[freq] ? freq : 0;
    const off = svc.frequencies[activeFreq].off;

    return (
        <section id="packages" className="bg-white px-4 py-14 text-[#12302f] sm:px-6 sm:py-20">
            <div className="mx-auto max-w-6xl text-center">
                <p className="text-sm uppercase tracking-[0.3em] text-brand">Packages</p>
                <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-[family-name:var(--font-head)]">Choose your shine</h2>

                {/* service switcher: packages ab service-wise alag hain */}
                <div className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-2">
                    {site.services.map((s, i) => (
                        <button key={s.title} type="button" aria-pressed={service === i}
                                onClick={() => setQuote({ service: i, freq: 0 })}
                                className={`rounded-full border px-4 py-2 cursor-pointer text-xs font-semibold transition sm:text-sm ${service === i ? "border-brand bg-brand text-white shadow-lg" : "border-emerald-200 text-brand hover:bg-emerald-50"}`}>
                            {s.title}
                        </button>
                    ))}
                </div>

                <div className="mx-auto mt-6 flex w-full max-w-sm gap-1 rounded-full bg-emerald-50 p-1">
                    {svc.frequencies.map((f, i) => (
                        <button key={f.label} aria-pressed={activeFreq === i} onClick={() => setQuote({ freq: i })}
                                className={`flex-1 cursor-pointer rounded-full px-1 py-2.5 text-xs font-semibold transition sm:text-sm ${activeFreq === i ? "bg-brand text-white shadow-lg" : "text-brand"}`}>
                            {f.label}
                            {f.off > 0 && <span className="ml-1 text-xs opacity-80">-{f.off}%</span>}
                        </button>
                    ))}
                </div>

                <div className="mx-auto mt-14 grid max-w-md gap-8 text-left lg:max-w-none lg:grid-cols-3 lg:gap-6">
                    {svc.packages.map((p, i) => {
                        const popular = i === 1;
                        return (
                            <Reveal key={`${svc.title}-${p.name}`}>
                                <article className={`relative flex h-full flex-col rounded-[2rem] p-6 transition duration-300 hover:-translate-y-2 sm:p-8 ${popular ? "bg-gradient-to-b from-[#0f4c4a] to-[#062c2b] text-white shadow-2xl" : "border border-emerald-100 bg-white shadow-lg hover:shadow-2xl"}`}>
                                    {popular && (
                                        <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-mint px-4 py-1.5 text-xs font-bold text-brand">★ Recommended</span>
                                    )}
                                    <h3 className="text-2xl font-semibold">{p.name}</h3>
                                    <p className="mt-1 text-sm opacity-80">{p.note}</p>
                                    <p className="mt-6 text-5xl font-bold xl:text-6xl">
                                        {money(discounted(p.price, off))}<span className="text-base font-normal opacity-70"> /visit</span>
                                    </p>
                                    <p className="mt-1 text-xs opacity-70">{svc.title}, 1 {svc.roomUnit}</p>

                                    <ul className="my-8 space-y-3 border-t border-current/10 pt-6">
                                        {svc.tasks.map((f) => {
                                            const has = p.includes.includes(f);
                                            return (
                                                <li key={f} className={`flex items-center gap-3 ${has ? "" : "opacity-60"}`}>
                                                    <span aria-hidden="true" className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${has ? "bg-mint text-brand" : "border border-current"}`}>
                                                        {has ? "✓" : "–"}
                                                    </span>
                                                    {f}
                                                    {!has && <span className="sr-only">(not included)</span>}
                                                </li>
                                            );
                                        })}
                                    </ul>

                                    <a href="#quote" onClick={() => setQuote({ plan: i })}
                                       className={`group mt-auto flex items-center justify-center gap-2 rounded-full py-4 font-semibold transition hover:scale-105 ${popular ? "bg-mint text-brand" : "bg-brand text-white"}`}>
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

                <p className="mx-auto mt-8 max-w-2xl text-sm text-gray-600">{svc.estimateNote}</p>

                <dl className="mx-auto mt-8 grid max-w-6xl gap-4 text-left sm:grid-cols-2">
                    {site.packageNotes.map(([t, d]) => (
                        <div key={t} className="rounded-2xl bg-emerald-50 p-5">
                            <dt className="font-semibold text-brand">{t}</dt>
                            <dd className="mt-1 text-sm text-gray-700">{d}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
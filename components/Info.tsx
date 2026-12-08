import { site } from "@/data/site";
import Reveal from "./Reveal";

export default function Info() {
    return (
        <section className="overflow-hidden py-14 sm:py-20 lg:py-24">
            <Reveal>
                <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
                    <p className="text-xs uppercase tracking-[0.3em] text-brand sm:text-sm">About us</p>
                    <h2 className="mt-4 text-balance text-2xl leading-snug [overflow-wrap:anywhere] sm:text-3xl md:text-4xl lg:text-5xl lg:leading-tight font-[family-name:var(--font-head)]">{site.about}</h2>
                    <p className="mt-6 inline-block max-w-full rounded-3xl bg-emerald-50 px-4 py-3 text-sm sm:rounded-full sm:px-6 sm:text-base">🕒 {site.hours}</p>
                </div>
            </Reveal>

            <h3 className="mb-4 mt-10 px-4 text-center font-semibold sm:mt-16">Areas we serve</h3>
            {/* tirchi patti heading ya agle section se na takraye, isliye vertical space */}
            <div className="py-[2vw]">
                <div className="-mx-4 -rotate-2 bg-brand py-3 text-white sm:py-4 lg:py-5">
                    <div className="marquee flex w-max">
                        {[0, 1].map((copy) => (
                            <ul key={copy} aria-hidden={copy === 1} className="flex">
                                {[...site.areas, ...site.areas].map((a, i) => (
                                    <li key={i} aria-hidden={i >= site.areas.length} className="whitespace-nowrap px-4 text-base font-semibold sm:px-6 sm:text-xl lg:px-8 lg:text-2xl">✦ {a}</li>
                                ))}
                            </ul>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
import Link from "next/link";
import { site } from "@/data/site";
import Reveal from "./Reveal";

const careIcons: Record<string, string> = {
    Questions: "💬",
    Complaints: "🛠️",
    Rescheduling: "📅",
    Feedback: "⭐",
};

const initials = (name: string) =>
    name.split(" ").map((w) => w[0]).join("").replace(".", "").slice(0, 2);

export default function Info() {
    return (
        <section id="about" className="overflow-hidden bg-white py-14 text-[#12302f] sm:py-20 lg:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                {/* intro + contact card */}
                <Reveal>
                    <div className="grid items-stretch gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
                        <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-brand sm:text-sm">About us</p>
                            <h2 className="mt-4 text-balance text-3xl leading-tight sm:text-4xl lg:text-5xl font-[family-name:var(--font-head)]">
                                Careful cleaning, clear communication
                            </h2>
                            <p className="mt-5 max-w-xl text-base text-gray-700 sm:text-lg">
                                {site.about} Here is who you will deal with and what to expect if you ever need help.
                            </p>
                        </div>

                        <div className="rounded-[2rem] bg-gradient-to-br from-[#0f4c4a] to-[#031c1b] p-6 text-white shadow-2xl sm:p-8">
                            <p className="text-xs uppercase tracking-widest text-mint">Talk to us</p>
                            <p className="mt-4 flex items-center gap-3 text-sm sm:text-base"><span aria-hidden="true">🕒</span>{site.hours}</p>
                            <p className="mt-3 flex items-center gap-3 text-sm sm:text-base">
                                <span aria-hidden="true">📞</span>
                                <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="underline-offset-4 hover:underline">{site.phone}</a>
                            </p>
                            <p className="mt-3 flex items-center gap-3 text-sm sm:text-base [overflow-wrap:anywhere]">
                                <span aria-hidden="true">✉️</span>
                                <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">{site.email}</a>
                            </p>
                            <a href="#quote" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-mint py-3 text-sm font-semibold text-brand transition hover:scale-105">
                                Build a quote
                            </a>
                        </div>
                    </div>
                </Reveal>

                {/* team: photo cards (photo na ho to initials dikhte hain) */}
                <p className="mt-14 text-xs uppercase tracking-[0.3em] text-brand sm:mt-16 sm:text-sm">Our people</p>
                <h3 className="mb-8 mt-2 text-2xl font-semibold sm:text-3xl font-[family-name:var(--font-head)]">Meet the team</h3>
                <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                    {site.team.map((m, i) => (
                        <li key={m.name} className={i % 2 === 1 ? "lg:mt-8" : ""}>
                            <Reveal>
                                <article tabIndex={0}
                                         className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f4c4a] to-[#031c1b] shadow-lg outline-none transition duration-500 hover:-translate-y-2 hover:shadow-2xl focus-visible:ring-4 focus-visible:ring-mint">
                                    {/* fallback: initials, photo ke peeche */}
                                    <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-6xl font-bold text-mint/40 sm:text-7xl">
                                        {initials(m.name)}
                                    </span>
                                    {m.image && (
                                        <img src={m.image} alt={m.alt} loading="lazy"
                                             className="absolute inset-0 h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

                                    <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-5">
                                        <span className="inline-block rounded-full bg-mint px-2.5 py-1 text-[10px] font-bold text-brand sm:text-xs">{m.role}</span>
                                        <h4 className="mt-2 text-base font-semibold sm:text-xl">{m.name}</h4>
                                        {/* mobile par hamesha dikhta hai; desktop par hover/focus par khulta hai */}
                                        <p className="mt-1 text-xs text-white/85 transition-all duration-500 sm:text-sm lg:max-h-0 lg:overflow-hidden lg:opacity-0 lg:group-hover:max-h-28 lg:group-hover:opacity-100 lg:group-focus-within:max-h-28 lg:group-focus-within:opacity-100">
                                            {m.focus}
                                        </p>
                                    </div>
                                </article>
                            </Reveal>
                        </li>
                    ))}
                </ul>

                {/* customer care */}
                <h3 className="mb-6 mt-14 text-2xl font-semibold sm:mt-16">Customer care</h3>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {site.care.map((c) => (
                        <li key={c.title} className="rounded-3xl bg-emerald-50 p-5 sm:p-6">
                            <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-white text-xl shadow">
                                {careIcons[c.title] ?? "✓"}
                            </span>
                            <h4 className="mt-4 font-semibold text-brand">{c.title}</h4>
                            <p className="mt-1 text-sm text-gray-700">{c.text}</p>
                        </li>
                    ))}
                </ul>
            </div>

            <h3 className="mb-4 mt-14 px-4 text-center font-semibold sm:mt-16">
                <Link href="/service-areas" className="underline-offset-4 hover:underline">Areas we serve</Link>
            </h3>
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
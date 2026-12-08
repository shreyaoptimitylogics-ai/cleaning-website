"use client";
import { useEffect, useRef, useState } from "react";

// naya sawaal yahan ek line me add karo
const faqs = [
    { cat: "Service", q: "Do I need to provide supplies?", a: "Sample answer: we can bring all the basic supplies." },
    { cat: "Service", q: "How long does a cleaning take?", a: "It depends on the size and condition of the space." },
    { cat: "Service", q: "Do you clean offices?", a: "Yes, office cleaning is one of our sample services." },
    { cat: "Booking", q: "Can I reschedule?", a: "Sample answer: yes, just let us know in advance." },
    { cat: "Booking", q: "How do I book?", a: "Use the quote section to choose a service and package." },
    { cat: "Pricing", q: "What do packages cost?", a: "See the Packages section for sample prices." },
    { cat: "Pricing", q: "Is the quote free?", a: "Sample answer: yes, the quote is free." },
];
const categories = ["All", ...new Set(faqs.map((f) => f.cat))];

function Arrow({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={`h-4 w-4 shrink-0 transition-transform sm:h-5 sm:w-5 ${className}`}
             fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    );
}

export default function FAQ() {
    const [cat, setCat] = useState("All");
    const [search, setSearch] = useState("");
    const [limit, setLimit] = useState(5);
    const [asked, setAsked] = useState<(typeof faqs)[number][]>([]);
    const [typing, setTyping] = useState(false);
    const chat = useRef<HTMLDivElement>(null);
    const panel = useRef<HTMLDivElement>(null);

    const list = faqs.filter(
        (f) => (cat === "All" || f.cat === cat) && f.q.toLowerCase().includes(search.trim().toLowerCase())
    );

    useEffect(() => {
        if (!typing) return;
        const t = setTimeout(() => setTyping(false), 900);
        return () => clearTimeout(t);
    }, [typing, asked]);

    useEffect(() => {
        chat.current?.scrollTo({ top: chat.current.scrollHeight, behavior: "smooth" });
    }, [asked, typing]);

    const ask = (f: (typeof faqs)[number]) => {
        setAsked((p) => [...p, f]);
        setTyping(true);
        // on phone and tablet the chat is below the list
        if (window.innerWidth < 1024) panel.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    const bubble = "pop w-fit max-w-[88%] break-words px-4 py-2.5 text-sm sm:max-w-[80%] sm:px-5 sm:py-3 sm:text-base";
    const bot = `${bubble} rounded-3xl rounded-bl-md bg-emerald-50`;

    return (
        <section className="bg-white px-3 py-14 text-[#12302f] sm:px-4 md:py-20">
            <style>{`
                @keyframes pop { from { opacity: 0; transform: translateY(14px) scale(.92); } }
                .pop { animation: pop .4s cubic-bezier(.2,1.4,.4,1) both; }
                @media (prefers-reduced-motion: reduce) { .pop { animation: none; } }
            `}</style>

            <div className="mx-auto max-w-6xl">
                <p className="text-center text-xs uppercase tracking-[0.3em] text-brand sm:text-sm">Help desk</p>
                <h2 className="mb-8 mt-2 text-center text-2xl sm:mb-12 sm:text-4xl md:text-5xl font-[family-name:var(--font-head)]">
                    Got questions? <span className="text-brand">Let’s chat</span>
                </h2>

                <div className="grid gap-4 sm:gap-6 lg:grid-cols-[1fr_1.2fr]">
                    {/* question list */}
                    <div className="min-w-0 rounded-3xl border border-emerald-100 bg-white p-4 shadow-xl sm:rounded-[2rem] sm:p-6 md:p-8">
                        <input value={search} onChange={(e) => { setSearch(e.target.value); setLimit(5); }}
                               placeholder="Search a question..." aria-label="Search questions"
                               className="w-full rounded-full border border-emerald-200 px-5 py-3 text-base outline-none transition placeholder:text-gray-400 focus:border-brand focus:ring-4 focus:ring-mint/50 sm:px-6 sm:py-4" />
                        <div className="my-4 flex flex-wrap gap-2 sm:my-5">
                            {categories.map((c) => (
                                <button key={c} aria-pressed={cat === c} onClick={() => { setCat(c); setLimit(5); }}
                                        className={`rounded-full px-3.5 py-1.5 text-xs transition sm:px-5 sm:py-2 sm:text-sm ${cat === c ? "bg-brand font-semibold text-white" : "bg-emerald-50 text-brand hover:bg-emerald-100"}`}>
                                    {c}
                                </button>
                            ))}
                        </div>
                        <ul className="space-y-2 sm:space-y-3">
                            {list.slice(0, limit).map((f) => (
                                <li key={f.q}>
                                    <button onClick={() => ask(f)} disabled={typing}
                                            className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-emerald-100 px-4 py-3 text-left text-sm transition hover:border-brand hover:bg-emerald-50 sm:px-5 sm:py-4 sm:text-base">
                                        {f.q}
                                        <Arrow className="text-brand group-hover:translate-x-1" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                        {list.length === 0 && <p className="text-sm text-gray-500">No match. Try another word.</p>}
                        {list.length > limit && (
                            <button onClick={() => setLimit(limit + 5)} className="mt-4 flex w-full items-center justify-center gap-2 text-sm font-semibold text-brand">
                                Show more ({list.length - limit}) <Arrow className="rotate-90" />
                            </button>
                        )}
                    </div>

                    {/* chat */}
                    <div ref={panel} className="flex h-[460px] min-w-0 flex-col overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-xl sm:h-[560px] sm:rounded-[2rem] lg:h-auto lg:min-h-[620px]">
                        <div className="flex items-center gap-3 bg-brand p-4 text-white sm:gap-4 sm:p-6">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mint text-lg sm:h-12 sm:w-12 sm:text-xl">✨</span>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold sm:text-base">SparkleNest Helper</p>
                                <p className="text-xs text-mint">● Demo assistant</p>
                            </div>
                            {asked.length > 0 && (
                                <button onClick={() => { setAsked([]); setTyping(false); }} className="shrink-0 rounded-full border border-white/30 px-3 py-1.5 text-xs hover:bg-white/10 sm:px-4">
                                    Clear chat
                                </button>
                            )}
                        </div>

                        <div className="relative min-h-0 flex-1">
                            <div ref={chat} role="log" className="absolute inset-0 space-y-3 overflow-y-auto p-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:space-y-4 sm:p-6">
                                <p className={bot}>Hi! 👋 Pick a question and I’ll answer.</p>
                                {asked.map((f, i) => (
                                    <div key={i} className="space-y-3 sm:space-y-4">
                                        <p className={`${bubble} ml-auto rounded-3xl rounded-br-md bg-brand text-white`}>{f.q}</p>
                                        <p className={`${bot} ${typing && i === asked.length - 1 ? "animate-pulse" : ""}`}>
                                            {typing && i === asked.length - 1 ? "● ● ●" : f.a}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <a href="#quote" className="group m-3 flex items-center justify-center gap-2 rounded-full bg-mint px-3 py-3 text-center text-sm font-semibold text-brand transition hover:scale-[1.02] sm:m-5 sm:py-4 sm:text-base">
                            Still need help? Get a quote <Arrow className="group-hover:translate-x-1" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
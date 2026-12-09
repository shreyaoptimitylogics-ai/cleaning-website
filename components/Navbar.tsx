"use client";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const links = [
    { id: "services", label: "Services" },
    { id: "work", label: "Work" },
    { id: "packages", label: "Packages" },
    { id: "about", label: "About" },
    { id: "faq", label: "FAQ" },
];

function Arrow() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
             fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    );
}

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [progress, setProgress] = useState(0);
    const [active, setActive] = useState("");
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setScrolled(window.scrollY > 40);
            setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
            const line = window.innerHeight / 2;
            const current = links.find(({ id }) => {
                const r = document.getElementById(id)?.getBoundingClientRect();
                return r && r.top <= line && r.bottom >= line;
            });
            setActive(current?.id ?? "");
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", k);
        return () => window.removeEventListener("keydown", k);
    }, []);

    return (
        <header className={`fixed inset-x-0 z-50 px-3 transition-all duration-500 ${scrolled ? "top-2" : "top-3 sm:top-5"}`}>
            <div className="fixed inset-x-0 top-0 h-1 bg-gradient-to-r from-mint to-cyan-300" style={{ width: `${progress}%` }} />

            <nav className={`mx-auto rounded-[2rem] border border-white/40 backdrop-blur-xl transition-all duration-500 ${scrolled ? "max-w-4xl bg-white/90 shadow-xl" : "max-w-6xl bg-white/80 shadow-lg"}`}>
                <div className="flex items-center justify-between gap-3 px-3 py-2 sm:px-4">
                    <a href="/" className="flex min-w-0 items-center gap-2 text-sm font-bold text-brand sm:text-base">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-mint transition hover:rotate-180">✦</span>
                        <span className="truncate">{site.name}</span>
                    </a>

                    <div className="hidden shrink-0 items-center gap-1 text-sm xl:flex">
                        {links.map((l) => (
                            <a key={l.id} href={`/#${l.id}`} aria-current={active === l.id ? "true" : undefined}
                               className={`rounded-full px-3 py-2 transition ${active === l.id ? "bg-brand text-white" : "text-brand hover:bg-emerald-100"}`}>
                                {l.label}
                            </a>
                        ))}
                        <a href="/service-areas" className="rounded-full px-3 py-2 text-brand transition hover:bg-emerald-100">Areas</a>
                        <a href="/contact" className="rounded-full px-3 py-2 text-brand transition hover:bg-emerald-100">Contact</a>
                        <a href="/#quote" className="group ml-2 inline-flex items-center gap-2 rounded-full bg-mint px-5 py-2.5 font-semibold text-brand transition hover:scale-105 hover:shadow-lg">
                            Free Quote <Arrow />
                        </a>
                    </div>

                    <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu"
                            className="relative h-10 w-10 shrink-0 rounded-full bg-brand xl:hidden">
                        <span className={`absolute left-2.5 h-0.5 w-5 bg-white transition-all ${open ? "top-5 rotate-45" : "top-4"}`} />
                        <span className={`absolute left-2.5 h-0.5 w-5 bg-white transition-all ${open ? "top-5 -rotate-45" : "top-6"}`} />
                    </button>
                </div>

                <div id="mobile-menu" className={`grid transition-all duration-500 xl:hidden ${open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                        <div data-lenis-prevent className="flex max-h-[calc(100svh-6rem)] flex-col gap-2 overflow-y-auto p-4">
                            {[
                                ...links.map((l) => ({ href: `/#${l.id}`, label: l.label })),
                                { href: "/service-areas", label: "Areas" },
                                { href: "/contact", label: "Contact" },
                                { href: "/#quote", label: "Free Quote" },
                            ].map((l) => (
                                <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                                   className="group flex items-center justify-between rounded-2xl bg-emerald-50 px-4 py-3 font-semibold text-brand">
                                    {l.label}
                                    <Arrow />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}
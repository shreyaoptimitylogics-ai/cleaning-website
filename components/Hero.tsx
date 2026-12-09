"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { site } from "@/data/site";

gsap.registerPlugin(useGSAP);

export default function Hero() {
    const ref = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const wipe = (x: number, y: number) => {
        const c = canvasRef.current;
        const ctx = c?.getContext("2d");
        if (!c || !ctx) return;
        // brush ka size screen width ke hisaab se: 45px se 90px
        const radius = Math.min(90, Math.max(45, c.width * 0.1));
        ctx.globalCompositeOperation = "destination-out";
        const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
        g.addColorStop(0, "rgba(0,0,0,1)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
    };

    // foggy glass layer
    useEffect(() => {
        const c = canvasRef.current!;
        const ctx = c.getContext("2d")!;
        const paint = () => {
            c.width = c.offsetWidth;
            c.height = c.offsetHeight;
            ctx.fillStyle = "rgba(190,205,200,0.75)";
            ctx.fillRect(0, 0, c.width, c.height);
            // chhoti screen par kam droplets
            const drops = Math.min(700, Math.round((c.width * c.height) / 1400));
            for (let i = 0; i < drops; i++) {
                ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.5})`;
                ctx.beginPath();
                ctx.arc(Math.random() * c.width, Math.random() * c.height, Math.random() * 3, 0, Math.PI * 2);
                ctx.fill();
            }
        };
        paint();
        let width = window.innerWidth;
        const onResize = () => {
            if (window.innerWidth !== width) { width = window.innerWidth; paint(); }
        };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    useGSAP(() => {
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.from(".word", { yPercent: 120, rotate: 6, stagger: 0.08, duration: 1, ease: "power4.out" });
            gsap.from(".hero-item", { y: 30, opacity: 0, stagger: 0.15, delay: 0.6 });

            // automatic first swipe
            const p = { t: 0 };
            gsap.to(p, {
                t: 1, duration: 2.2, delay: 0.3, ease: "power1.inOut",
                onUpdate: () => {
                    const c = canvasRef.current!;
                    wipe(p.t * c.width, c.height * (0.45 + 0.22 * Math.sin(p.t * Math.PI * 3)));
                },
            });
        });
        mm.add("(prefers-reduced-motion: reduce)", () => {
            gsap.set(canvasRef.current, { display: "none" });
        });
    }, { scope: ref });

    return (
        <section
            ref={ref}
            onPointerMove={(e) => {
                const c = canvasRef.current;
                if (!c) return;
                const r = c.getBoundingClientRect();
                // canvas stretch ho jaye tab bhi wipe sahi jagah par ho
                wipe((e.clientX - r.left) * (c.width / r.width), (e.clientY - r.top) * (c.height / r.height));
            }}
            className="relative flex min-h-[92svh] touch-pan-y items-center overflow-hidden text-white"
        >
            <img
                src="/images/woman-cleaning-bright-window-interior.webp"
                alt={site.services[3].imageAlt}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover object-[70%_center] md:object-center"
            />
            <div className="absolute inset-0 bg-[#031c1b]/75 md:bg-transparent md:bg-gradient-to-r md:from-[#031c1b]/95 md:via-[#031c1b]/70 md:to-transparent" />
            <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />

            <div className="relative mx-auto w-full max-w-6xl px-4 pb-36 pt-16 sm:px-6 sm:py-20 lg:px-8 [text-shadow:0_2px_20px_rgba(0,0,0,.7)]">
                <p className="hero-item mb-2 text-sm font-semibold uppercase tracking-widest text-mint">{site.name}</p>
                <div className="hero-item mb-5 flex flex-wrap items-center gap-2">
                    <p className="inline-flex items-center gap-2 rounded-full border border-mint/40 bg-black/40 px-3 py-2 text-xs text-mint motion-reduce:hidden sm:px-4 sm:text-sm">
                        <img src="/svg/sparkle.svg" alt="" width="15" height="15" className="shrink-0" />
                        Wipe the screen to see the shine
                    </p>
                    <button type="button" onClick={() => { const c = canvasRef.current; c?.getContext("2d")?.clearRect(0, 0, c.width, c.height); }}
                            className="rounded-full border border-white/40 bg-black/40 px-3 py-2 text-xs motion-reduce:hidden sm:px-4 sm:text-sm cursor-pointer">
                        Clear the glass
                    </button>
                </div>

                <h1 aria-label={site.headline} className="max-w-3xl text-4xl leading-tight sm:text-5xl md:text-6xl lg:text-7xl font-[family-name:var(--font-head)]">
                    {site.headline.split(" ").map((w, i) => (
                        <span key={i} aria-hidden="true" className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
                            <span className="word inline-block">{w}</span>
                        </span>
                    ))}
                </h1>
                <p className="hero-item mt-4 max-w-lg text-base sm:mt-5 sm:text-lg">{site.subline}</p>
                <div className="hero-item mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                    <a href="#quote" className="rounded-full bg-mint px-8 py-4 text-center font-semibold text-brand [text-shadow:none] transition hover:scale-105">
                        Get a Free Quote
                    </a>
                    <a href="#work" className="rounded-full border border-white/50 bg-black/30 px-8 py-4 text-center backdrop-blur">
                        See Our Work
                    </a>
                </div>
            </div>
        </section>
    );
}
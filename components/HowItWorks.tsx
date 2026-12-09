"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/data/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// steps ab site.ts ke `process` se aate hain (title, text, image)
const steps = site.process;

// Neeche ki Tailwind classes mein bhi yahi query hai, dono ko saath badalna
const PIN_QUERY = "(min-width: 768px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

export default function HowItWorks() {
    const root = useRef<HTMLElement>(null);

    useGSAP(() => {
        gsap.matchMedia().add(PIN_QUERY, () => {
            const section = root.current!;
            const panel = section.querySelector<HTMLElement>(".panel")!;
            const track = section.querySelector<HTMLElement>(".track")!;
            const distance = () => Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);
            const setHeight = () => { section.style.height = `${panel.offsetHeight + distance()}px`; };

            setHeight();
            ScrollTrigger.addEventListener("refreshInit", setHeight);

            gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
            })
                .to(track, { x: () => -distance() }, 0)
                .fromTo(".fill", { width: "0%" }, { width: "100%" }, 0)
                .fromTo(".sponge", { left: "0%", rotate: 0 }, { left: "100%", rotate: 720 }, 0);

            // images load hone ke baad width badal sakti hai, isliye recalculate
            const onLoad = () => ScrollTrigger.refresh();
            window.addEventListener("load", onLoad);

            // recalculate sections below, after the height change
            const frame = requestAnimationFrame(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });

            return () => {
                cancelAnimationFrame(frame);
                window.removeEventListener("load", onLoad);
                ScrollTrigger.removeEventListener("refreshInit", setHeight);
                section.style.height = "";
            };
        });
    }, { scope: root });

    return (
        <section ref={root} className="bg-[#062c2b] text-white">
            <div className="panel py-14 sm:py-20 [@media(min-width:768px)_and_(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:sticky [@media(min-width:768px)_and_(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:top-0 [@media(min-width:768px)_and_(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:flex [@media(min-width:768px)_and_(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:h-screen [@media(min-width:768px)_and_(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:flex-col [@media(min-width:768px)_and_(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:justify-center [@media(min-width:768px)_and_(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:overflow-hidden [@media(min-width:768px)_and_(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:py-0">
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
                    <h2 className="text-balance text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-head)]">Your cleaning journey</h2>

                    <div className="relative my-10 hidden h-2 rounded-full bg-white/15 [@media(min-width:768px)_and_(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:block">
                        <div className="fill h-full w-0 rounded-full bg-mint shadow-[0_0_20px_#a7f3d0]" />
                        <span aria-hidden="true" className="sponge absolute -top-4 left-0 -ml-5 text-4xl">🧽</span>
                    </div>

                    <div className="mt-8 [@media(min-width:768px)_and_(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:mt-0">
                        <ol className="track grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 [@media(min-width:768px)_and_(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:flex">
                            {steps.map((s, i) => (
                                <li key={s.title} className="group relative h-64 shrink-0 bg-gradient-to-br from-[#0f4c4a] to-[#031c1b] overflow-hidden rounded-3xl sm:h-80 sm:rounded-[2rem] [@media(min-width:768px)_and_(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:w-[min(460px,70vw)]">
                                    {/* photo (na ho to gradient background dikhta hai) */}
                                    {s.image && (
                                        <img src={s.image} alt={s.alt} loading="lazy" draggable={false}
                                             className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                                    )}
                                    <span aria-hidden="true" className="absolute left-5 top-5 z-10 text-5xl font-bold text-mint drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">0{i + 1}</span>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                                    <div className="absolute inset-x-0 bottom-0 p-5 lg:p-7">
                                        <h3 className="text-2xl lg:text-3xl font-[family-name:var(--font-head)]">{s.title}</h3>
                                        <p className="mt-2 text-sm text-white/80 sm:text-base">{s.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </section>
    );
}
"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
    const lenisRef = useRef<Lenis | null>(null);
    const pathname = usePathname();

    useEffect(() => {
        // reduce motion on ho to Lenis chalta hi nahi
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        // lerp kam = zyada smooth (par thoda laggy). 0.1 default hai, 0.05 se 0.12 ke beech try karo
        const lenis = new Lenis({ lerp: 0.07, wheelMultiplier: 0.9 });
        lenisRef.current = lenis;

        // GSAP ScrollTrigger (HowItWorks, Reveal) ke saath sync
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        // same-page #links: navbar, hero, packages, footer...
        const onClick = (e: MouseEvent) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const a = (e.target as Element).closest("a");
            if (!a || a.target === "_blank") return;
            const url = new URL(a.href, window.location.href);
            if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
            const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
            if (!el) return;
            e.preventDefault();
            lenis.scrollTo(el, { offset: -80, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) }); // navbar ke neeche rukne ke liye
        };
        document.addEventListener("click", onClick);

        return () => {
            document.removeEventListener("click", onClick);
            gsap.ticker.remove(tick);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    // naye page par hamesha upar se shuru
    useEffect(() => {
        lenisRef.current?.scrollTo(0, { immediate: true });
    }, [pathname]);

    return null;
}
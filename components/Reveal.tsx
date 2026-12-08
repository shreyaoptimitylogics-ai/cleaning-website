"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Reveal({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
            gsap.from(ref.current, {
                y: 50, opacity: 0, duration: 0.7,
                scrollTrigger: { trigger: ref.current, start: "top 85%" },
            });
        });
    }, { scope: ref });

    return <div ref={ref} className="h-full">{children}</div>;
}
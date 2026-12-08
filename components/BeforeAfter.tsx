"use client";
import { useState } from "react";

const afterImg = "/images/spotless-modern-kitchen-with-island.webp";
const beforeImg = "/images/realistically-messy-modern-kitchen.webp";

export default function BeforeAfter() {
    const [pos, setPos] = useState(50);
    const photo = "absolute inset-0 h-full w-full object-cover";
    const tag = "pointer-events-none absolute top-2 rounded-full px-2.5 py-0.5 text-[11px] sm:top-4 sm:px-4 sm:py-1 sm:text-sm";

    return (
        <section id="work" className="bg-white px-3 py-14 sm:px-4 md:py-24">
            <div className="mx-auto max-w-7xl text-center">
                <p className="text-xs uppercase tracking-[0.3em] text-brand sm:text-sm">Side by side</p>
                <h2 className="mt-2 text-2xl sm:text-4xl md:text-5xl font-[family-name:var(--font-head)]">See the Difference</h2>
                <p className="mt-2 text-sm text-gray-600 sm:mt-3 sm:text-base">Drag the spark to compare.</p>

                <div className="mt-6 rounded-2xl bg-white p-1.5 shadow-2xl sm:mt-10 sm:rounded-[2rem] sm:p-3">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:rounded-3xl md:aspect-video">
                        <img src={afterImg} alt="Clean kitchen" className={photo} />
                        <img src={beforeImg} alt="Messy kitchen" className={photo}
                             style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />

                        <span className={`${tag} left-2 bg-black/60 text-white sm:left-4`}>Before</span>
                        <span className={`${tag} right-2 bg-mint font-semibold text-brand sm:right-4`}>After ✨</span>

                        {/* invisible slider over the photo */}
                        <input
                            type="range" min={0} max={100} value={pos}
                            aria-label="Compare before and after"
                            onChange={(e) => setPos(Number(e.target.value))}
                            className="peer absolute inset-0 z-20 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
                        />

                        {/* center line and spark */}
                        <div className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_20px_white] peer-focus-visible:bg-mint sm:w-[3px]"
                             style={{ left: `${pos}%` }}>
                            <svg viewBox="0 0 24 24" aria-hidden="true" fill="white"
                                 className="spark absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_12px_#34d399] sm:h-16 sm:w-16">
                                <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" />
                            </svg>
                            <style>{`
                                @keyframes twinkle { 50% { scale: .7; rotate: 90deg; } }
                                .spark { animation: twinkle 1.8s ease-in-out infinite; }
                                @media (prefers-reduced-motion: reduce) { .spark { animation: none; } }
                            `}</style>
                        </div>
                    </div>
                </div>

                <p className="mt-3 text-[11px] text-gray-500 sm:text-xs">AI-generated illustration for demo purposes.</p>
            </div>
        </section>
    );
}
"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

export default function ServiceAreas() {
    const [text, setText] = useState("");
    const [selected, setSelected] = useState("");
    const matches = site.areas.filter((a) => a.toLowerCase().includes(text.trim().toLowerCase()));
    const place = selected ? `${selected}, Austin, TX` : "Austin, TX";

    return (
        <>
            <Navbar />
            <div className="bg-white px-4 pb-16 pt-28 text-[#12302f] sm:px-6 md:pb-24 md:pt-36">
                <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
                    <div className="min-w-0">
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-[family-name:var(--font-head)]">Areas we serve</h1>
                        <p className="mt-3 text-gray-700 sm:mt-4">Search your neighbourhood. Hours: {site.hours}.</p>

                        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Search area" aria-label="Search area"
                               className="mt-6 w-full border-b border-gray-400 py-3 text-base outline-none transition placeholder:text-gray-500 focus:border-brand sm:mt-10 sm:py-4 sm:text-lg" />

                        <ul className="mt-2 sm:mt-4">
                            {matches.map((a) => (
                                <li key={a} className="border-b border-gray-100">
                                    <button aria-pressed={selected === a} onClick={() => setSelected(a)}
                                            className="group flex w-full items-center justify-between gap-3 py-4 text-left sm:py-5">
                                        <span className={`min-w-0 break-words text-lg transition-all group-hover:pl-2 sm:text-xl ${selected === a ? "pl-2 font-semibold text-brand" : ""}`}>{a}</span>
                                        <span className={`shrink-0 rounded-full px-3 py-1 text-xs transition sm:px-4 ${selected === a ? "bg-brand text-white" : "bg-emerald-50 text-brand"}`}>
                      Available
                    </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <p role="status" className="py-4 text-gray-700">
                            {matches.length === 0 ? <>Not in our list. <Link href="/contact" className="font-semibold text-brand underline">Contact us</Link> to ask.</> : ""}
                        </p>

                        <Link href="/#quote" className="mt-4 block w-full rounded-full bg-brand px-8 py-4 text-center font-semibold text-white transition hover:opacity-90 sm:inline-block sm:w-auto">
                            Get a free quote
                        </Link>
                    </div>

                    <div className="min-w-0">
                        <iframe title="Service area map" loading="lazy" referrerPolicy="no-referrer"
                                className="block h-72 w-full rounded-2xl border-0 grayscale sm:h-96 lg:sticky lg:top-28 lg:h-[600px]"
                                src={`https://www.google.com/maps?q=${encodeURIComponent(place)}&output=embed`} />
                        <p className="mt-3 text-center text-xs text-gray-600">Map loads content from Google.</p>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}
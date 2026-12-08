"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

const details = [
    ["Phone", site.phone],
    ["Email", site.email],
    ["Hours", site.hours],
];

export default function Contact() {
    const [sent, setSent] = useState(false);
    // text-base stops iPhone from zooming into inputs
    const field = "block w-full min-w-0 border-b border-gray-300 bg-transparent py-3 text-base outline-none transition placeholder:text-gray-400 focus:border-brand sm:py-4";

    return (
        <>
            <Navbar />
            <main className="bg-white px-4 pb-16 pt-28 text-[#12302f] sm:px-6 md:pb-24 md:pt-36">
                <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:gap-10 lg:gap-16">
                    <div className="min-w-0">
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-[family-name:var(--font-head)]">Contact us</h1>
                        <p className="mt-3 text-gray-500 sm:mt-4">Tell us about your space.</p>

                        <dl className="mt-8 md:mt-12">
                            {details.map(([label, value]) => (
                                <div key={label} className="border-t border-gray-200 py-4 sm:py-5">
                                    <dt className="text-xs uppercase tracking-widest text-gray-400">{label}</dt>
                                    <dd className="mt-1 break-words text-base sm:text-lg">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <form className="min-w-0 space-y-4 sm:space-y-6" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                        <input aria-label="Name" placeholder="Sample name" className={field} />
                        <input aria-label="Area" placeholder="Sample area" className={field} />
                        <select aria-label="Service" className={field}>
                            {site.services.map((s) => <option key={s.title}>{s.title}</option>)}
                        </select>
                        <textarea aria-label="Message" placeholder="Sample message" rows={4} className={`${field} resize-none`} />
                        <button className="w-full rounded-full bg-brand py-4 font-semibold text-white transition hover:opacity-90">
                            {sent ? "✓ Done" : "Send message"}
                        </button>
                        <p role="status" className="text-center text-xs text-gray-400">
                            {sent ? "Demo only: nothing was sent or saved." : "Demo form. Please don’t enter real details."}
                        </p>
                    </form>
                </div>

                <div className="mx-auto mt-12 max-w-5xl md:mt-20">
                    <iframe title="Sample location map" loading="lazy"
                            className="block h-64 w-full rounded-2xl border-0 grayscale sm:h-80 lg:h-96"
                            src="https://www.google.com/maps?q=Austin,TX&output=embed" />
                    <p className="mt-3 text-center text-xs text-gray-400">Sample location</p>
                </div>
            </main>
            <Footer />
        </>
    );
}
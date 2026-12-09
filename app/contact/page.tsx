"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

const details = [
    ["Phone", site.phone],
    ["Email", site.email],
    ["Hours", site.hours],
    ["Address", site.address],
];

// map address se banta hai, to site.ts mein address badalne par map apne aap badal jata hai
const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;

export default function Contact() {
    const [sent, setSent] = useState(false);
    // text-base: iPhone par input zoom nahi hota
    const field = "mt-1 block w-full min-w-0 border-b border-gray-400 bg-transparent py-3 text-base outline-none transition placeholder:text-gray-500 focus:border-brand";
    const label = "block text-xs uppercase tracking-widest text-gray-600";

    return (
        <>
            <Navbar />
            <div className="bg-white px-4 pb-16 pt-28 text-[#12302f] sm:px-6 md:pb-24 md:pt-36">
                <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 lg:gap-16">
                    <div className="min-w-0">
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-[family-name:var(--font-head)]">Contact us</h1>
                        <p className="mt-3 text-gray-700 sm:mt-4">Tell us about your space.</p>
                        <dl className="mt-8 md:mt-12">
                            {details.map(([l, v]) => (
                                <div key={l} className="border-t border-gray-200 py-4">
                                    <dt className="text-xs uppercase tracking-widest text-gray-600">{l}</dt>
                                    <dd className="mt-1 break-words text-base sm:text-lg">{v}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <form className="min-w-0 space-y-5" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                        <div><label htmlFor="c-name" className={label}>Name</label>
                            <input id="c-name" name="name" required autoComplete="off" placeholder="Your name" className={field} /></div>
                        <div><label htmlFor="c-area" className={label}>Area</label>
                            <input id="c-area" name="area" autoComplete="off" placeholder="Your area" className={field} /></div>
                        <div><label htmlFor="c-service" className={label}>Service</label>
                            <select id="c-service" name="service" className={field}>
                                {site.services.map((s) => <option key={s.title}>{s.title}</option>)}
                            </select></div>
                        <div><label htmlFor="c-msg" className={label}>Message</label>
                            <textarea id="c-msg" name="message" required rows={4} placeholder="How can we help?" className={`${field} resize-none`} /></div>
                        <button className="w-full rounded-full cursor-pointer bg-brand py-4 font-semibold text-white transition hover:opacity-90">
                            {sent ? "✓ Done" : "Send message"}
                        </button>
                        <p role="status" className="text-center text-xs text-gray-600">
                            {sent ? "Demo only: nothing was sent or saved." : "Demo form. Please don’t enter real details."}
                        </p>
                    </form>
                </div>

                <section id="policy" className="mx-auto mt-12 max-w-5xl rounded-2xl bg-emerald-50 p-6 md:mt-20">
                    <h2 className="text-xl font-semibold text-brand">Cancellation and rescheduling</h2>
                    <p className="mt-2 text-gray-700">{site.cancellation}</p>
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-gray-700">
                        <li>To reschedule or cancel, call {site.phone} or email {site.email}.</li>
                        <li>Please share your name, visit date and booking reference.</li>
                        <li>We will confirm your change by email.</li>
                    </ul>
                </section>

                {/* Google Map: site.address ki location dikhata hai */}
                <section aria-labelledby="map-heading" className="mx-auto mt-8 max-w-5xl">
                    <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
                        <h2 id="map-heading" className="text-xl font-semibold text-brand">Our location</h2>
                        <a href={mapLink} target="_blank" rel="noopener noreferrer"
                           className="text-sm font-semibold text-brand underline-offset-4 hover:underline">
                            Open in Google Maps ↗
                        </a>
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-emerald-50">
                        <iframe title={`Map showing ${site.address}`} src={mapSrc} loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade" allowFullScreen
                                className="h-64 w-full border-0 sm:h-80 lg:h-96" />
                    </div>
                    <p className="mt-2 text-xs text-gray-600">{site.address}. Map loads content from Google.</p>
                </section>
            </div>
            <Footer />
        </>
    );
}
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

export default function FloatingContact() {
    const path = usePathname();
    if (path === "/contact") return null;

    const btn =
        "group flex h-12 min-w-12 items-center justify-center rounded-full px-3 shadow-2xl transition hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current motion-reduce:transition-none sm:h-14 sm:min-w-14 sm:px-4";
    const icon = "text-xl leading-none sm:text-2xl";
    // Label sirf md aur usse badi screens par expand hota hai
    const label =
        "hidden max-w-0 overflow-hidden whitespace-nowrap font-semibold transition-all duration-500 motion-reduce:transition-none md:inline-block md:group-hover:ml-2 md:group-hover:max-w-32 md:group-focus-visible:ml-2 md:group-focus-visible:max-w-32";

    return (
        <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-[calc(1rem+env(safe-area-inset-right,0px))] z-40 flex flex-col items-end gap-2 sm:bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] sm:right-[calc(1.25rem+env(safe-area-inset-right,0px))] sm:gap-3 [@media(max-height:500px)]:flex-row">
            <Link href="/contact" aria-label="Contact us" className={`${btn} bg-mint text-brand`}>
                <span aria-hidden="true" className={icon}>💬</span>
                <span className={label}>Contact</span>
            </Link>
            <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} aria-label="Call us" className={`${btn} bg-brand text-white`}>
                <span aria-hidden="true" className={icon}>📞</span>
                <span className={label}>Call now</span>
            </a>
        </div>
    );
}
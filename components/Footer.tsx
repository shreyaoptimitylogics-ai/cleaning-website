import Link from "next/link";
import { site } from "@/data/site";

const explore = [
    ["Services", "/#services"],
    ["Our work", "/#work"],
    ["Packages", "/#packages"],
    ["Service areas", "/service-areas"],
    ["FAQ", "/#faq"],
    ["Cancellation policy", "/contact#policy"],
    ["Contact", "/contact"],
];

function Arrow({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={`h-5 w-5 shrink-0 transition-transform ${className}`}
             fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    );
}

export default function Footer() {
    const link = "inline-block py-1.5 text-gray-600 transition hover:translate-x-1 hover:text-brand";
    const heading = "mb-3 text-xs uppercase tracking-widest text-gray-600";

    return (
        <footer className="overflow-hidden border-t border-gray-200 bg-white px-4 pt-12 text-[#12302f] sm:px-6 md:pt-16 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <div className="flex flex-col items-center gap-6 border-b border-gray-200 pb-10 text-center md:flex-row md:justify-between md:pb-12 md:text-left">
                    <h2 className="text-balance text-2xl sm:text-3xl md:text-4xl font-[family-name:var(--font-head)]">Ready for a cleaner space?</h2>
                    <Link href="/#quote" className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 font-semibold text-white transition hover:opacity-90 sm:w-auto">
                        Get a free quote <Arrow className="group-hover:translate-x-1" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-3 md:grid-cols-[2fr_1fr_1.5fr] md:gap-10 md:py-12">
                    <div className="min-w-0">
                        <p className="font-bold text-brand">✦ {site.name}</p>
                        <p className="mt-3 max-w-sm text-sm text-gray-500">{site.subline}</p>
                    </div>
                    <nav aria-label="Footer" className="min-w-0">
                        <p className={heading}>Explore</p>
                        <ul className="grid grid-cols-2 gap-x-4 text-sm sm:grid-cols-1">
                            {explore.map(([label, href]) => (
                                <li key={href}><Link href={href} className={link}>{label}</Link></li>
                            ))}
                        </ul>
                    </nav>
                    <div className="min-w-0">
                        <p className={heading}>Contact</p>
                        <ul className="text-sm text-gray-600 [overflow-wrap:anywhere]">
                            <li><a href={`tel:${site.phone.replace(/\s/g, "")}`} className={link}>{site.phone}</a></li>
                            <li><a href={`mailto:${site.email}`} className={link}>{site.email}</a></li>
                            <li className="py-1.5">{site.hours}</li>
                        </ul>
                    </div>
                </div>

                {/* big brand name */}
                <p aria-hidden="true" className="select-none whitespace-nowrap bg-gradient-to-b from-brand/20 to-transparent bg-clip-text pb-2 text-center text-[15vw] font-bold leading-tight text-transparent sm:pb-4 sm:text-[13vw] xl:text-[10rem] font-[family-name:var(--font-head)]">
                    {site.name.split(" ")[0]}
                </p>

                {/* mobile par extra bottom space, taaki floating buttons text ko na dhakein */}
                <p className="border-t border-gray-200 pb-36 pt-6 text-center text-xs text-gray-600 sm:pb-6">
                    © 2026 {site.name}
                </p>
            </div>
        </footer>
    );
}
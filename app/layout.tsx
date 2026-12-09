import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import FloatingContact from "@/components/FloatingContact";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({ subsets: ["latin"] });
const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-head" });

export const metadata: Metadata = {
    metadataBase: new URL("https://sparklenest-cleaning.netlify.app"),
    title: { default: "SparkleNest Cleaning", template: "%s | SparkleNest Cleaning" },
    description: "Home and office cleaning, booked in minutes.",
    robots: { index: false, follow: false },
    icons: { icon: "/icon.svg" },
    openGraph: {
        title: "SparkleNest Cleaning",
        description: "Home and office cleaning, booked in minutes.",
        images: ["/og.png"],
    },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#0f4c4a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" data-scroll-behavior="smooth">
        <body className={`${inter.className} ${poppins.variable}`}>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
            Skip to content
        </a>
        <main id="main">{children}</main>
        <FloatingContact />
        <SmoothScroll />
        </body>
        </html>
    );
}
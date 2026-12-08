import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import FloatingContact from "@/components/FloatingContact";

const inter = Inter({ subsets: ["latin"] });
const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-head" });

export const metadata: Metadata = {
    title: "SparkleNest Cleaning | Demo Website",
    description: "Demo website for a home and office cleaning business.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
        <body className={`${inter.className} ${poppins.variable}`}>
        {children}
        <FloatingContact />
        </body>
        </html>
    );
}
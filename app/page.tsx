import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import BeforeAfter from "@/components/BeforeAfter";
import Packages from "@/components/Packages";
import Info from "@/components/Info";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/FAQ";

export default function Home() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Services />
                <BeforeAfter />
                <HowItWorks />
                <Packages />
                <Info />
                <FAQ />
                <QuoteForm />
            </main>
            <Footer />
        </>
    );
}
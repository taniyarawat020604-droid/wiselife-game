import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PosesPreview } from "@/components/landing/PosesPreview";
import { PrivacyNote } from "@/components/landing/PrivacyNote";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="flex-1 bg-grain">
      <Header />
      <Hero />
      <HowItWorks />
      <PosesPreview />
      <PrivacyNote />
      <Footer />
    </main>
  );
}

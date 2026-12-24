import { Header } from "@/components/header/Header";
import { Hero } from "@/components/hero/Hero";
import { WorkflowSection } from "@/components/workflow/WorkflowSection";
import { FeaturesSection } from "@/components/features/FeaturesSection";
import { Footer } from "@/components/footer/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f6f6f4] text-[#0b1120]">
      <Header />
      <main>
        <Hero />
        <WorkflowSection />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}

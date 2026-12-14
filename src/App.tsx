import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SolarShowcase from './components/SolarShowcase';
import ThreePillarsSection from './components/ThreePillarsSection';
import SolarChatbot from './components/SolarChatbot';
import SolarCalculator from './components/SolarCalculator';
import EngineerBooking from './components/EngineerBooking';
import HowItWorksSection from './components/HowItWorksSection';
import WhySolarFlowSection from './components/WhySolarFlowSection';
import FinalCtaSection from './components/FinalCtaSection';
import Footer from './components/Footer';
import type { CalculatorResult } from './lib/solarApi';

export default function App() {
  const [prefilledQuote, setPrefilledQuote] = useState<CalculatorResult | null>(null);
  const [assistantFocusTrigger, setAssistantFocusTrigger] = useState(0);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenAssistant = () => {
    scrollToSection('assistant');
    window.setTimeout(() => {
      setAssistantFocusTrigger((n) => n + 1);
    }, 350);
  };

  const handleVerifyQuote = (quote: CalculatorResult) => {
    setPrefilledQuote(quote);
    scrollToSection('booking');
  };

  return (
    <div className="min-h-screen bg-[#F5F3EB] text-[#182C38] flex flex-col">
      <Navbar onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection
          onExploreSolutions={() => scrollToSection('solutions')}
          onCalculateNeeds={() => scrollToSection('calculator')}
        />

        <SolarShowcase />

        <ThreePillarsSection
          onOpenAssistant={handleOpenAssistant}
          onOpenCalculator={() => scrollToSection('calculator')}
          onOpenBooking={() => scrollToSection('booking')}
        />

        <SolarChatbot
          onBookRoofVisit={() => scrollToSection('booking')}
          focusTrigger={assistantFocusTrigger}
        />

        <SolarCalculator onVerifyQuote={handleVerifyQuote} />

        <EngineerBooking
          prefilledQuote={prefilledQuote}
          onReturnHome={() => scrollToSection('home')}
        />

        <HowItWorksSection />

        <WhySolarFlowSection />

        <FinalCtaSection
          onOpenCalculator={() => scrollToSection('calculator')}
          onOpenAssistant={handleOpenAssistant}
        />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}

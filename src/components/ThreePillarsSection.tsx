import { ArrowRight, Calculator, MapPin, Sparkles } from 'lucide-react';

interface ThreePillarsSectionProps {
  onOpenAssistant: () => void;
  onOpenCalculator: () => void;
  onOpenBooking: () => void;
}

export default function ThreePillarsSection({
  onOpenAssistant,
  onOpenCalculator,
  onOpenBooking,
}: ThreePillarsSectionProps) {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#E9E7DC]/55 border-y border-[#182C38]/6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#355C78]">
            Intelligent Solar Suite
          </p>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight text-[#182C38] [text-wrap:balance]">
            Your Solar Journey Starts Here.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {/* Feature 01 — AI Solar Assistant */}
          <div className="rounded-[28px] p-7 sm:p-8 bg-gradient-to-br from-[#B9D9F2]/55 via-[#F5F3EB] to-[#FFFFFF] border border-[#355C78]/12 clay-surface flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-xs font-semibold text-[#355C78]">
                  01 · AI Solar Assistant
                </span>
                <div className="w-11 h-11 rounded-2xl bg-[#355C78] text-[#F6C477] flex items-center justify-center shadow-sm">
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
              <h3 className="mt-6 font-display font-bold text-2xl text-[#182C38] tracking-tight">
                Your Personal Solar Expert
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#586770] leading-relaxed">
                Get instant answers to your solar questions, understand your requirements, and explore the right solar solution.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#182C38]/8">
              <button
                type="button"
                onClick={onOpenAssistant}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold clay-button-deep transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355C78]"
              >
                <span>Talk to AI</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Feature 02 — Smart Solar Calculator */}
          <div className="rounded-[28px] p-7 sm:p-8 bg-gradient-to-br from-[#F5F3EB] via-[#FFFFFF] to-[#F6C477]/22 border border-[#E9B65C]/30 clay-surface flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-xs font-semibold text-[#355C78]">
                  02 · Smart Solar Calculator
                </span>
                <div className="w-11 h-11 rounded-2xl bg-[#E9B65C] text-[#182C38] flex items-center justify-center shadow-sm">
                  <Calculator className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
              <h3 className="mt-6 font-display font-bold text-2xl text-[#182C38] tracking-tight">
                Calculate Your Solar Needs
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#586770] leading-relaxed">
                Estimate solar panels, system capacity, daily energy production, and budget using your roof dimensions or AC requirements.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#182C38]/8">
              <button
                type="button"
                onClick={onOpenCalculator}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold clay-button-gold transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B65C]"
              >
                <span>Calculate Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Feature 03 — Engineer Site Visit */}
          <div className="rounded-[28px] p-7 sm:p-8 bg-gradient-to-br from-[#E9E7DC] via-[#F5F3EB] to-[#B9D9F2]/35 border border-[#355C78]/12 clay-surface flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-xs font-semibold text-[#355C78]">
                  03 · Engineer Site Visit
                </span>
                <div className="w-11 h-11 rounded-2xl bg-[#182C38] text-[#B9D9F2] flex items-center justify-center shadow-sm">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
              <h3 className="mt-6 font-display font-bold text-2xl text-[#182C38] tracking-tight">
                Get Your Roof Professionally Assessed
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#586770] leading-relaxed">
                Schedule a professional rooftop inspection and get expert guidance for your solar installation.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#182C38]/8">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#FFFFFF] text-[#182C38] border border-[#182C38]/15 hover:bg-[#B9D9F2]/30 transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#355C78]"
              >
                <span>Book Site Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

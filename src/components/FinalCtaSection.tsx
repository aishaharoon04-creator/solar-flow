import { ArrowRight, Sparkles } from 'lucide-react';

interface FinalCtaSectionProps {
  onOpenCalculator: () => void;
  onOpenAssistant: () => void;
}

export default function FinalCtaSection({
  onOpenCalculator,
  onOpenAssistant,
}: FinalCtaSectionProps) {
  return (
    <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[34px] bg-gradient-to-br from-[#B9D9F2]/75 via-[#E8F2FA] to-[#F6C477]/45 border border-[#355C78]/15 px-6 sm:px-12 lg:px-16 py-14 sm:py-20 text-center shadow-[0_24px_60px_-24px_rgba(53,92,120,0.28)]">
          {/* Golden Solar Radiance */}
          <div
            aria-hidden="true"
            className="absolute -top-28 left-1/2 -translate-x-1/2 w-[480px] h-[260px] rounded-full bg-[#F6C477]/45 blur-3xl pointer-events-none"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight text-[#182C38] [text-wrap:balance]">
              Your Future Runs On Sunshine.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#182C38]/80 leading-relaxed">
              Start your journey towards intelligent, sustainable energy today.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onOpenCalculator}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl text-sm sm:text-base font-semibold clay-button-gold transition-all duration-200 whitespace-nowrap cursor-pointer"
              >
                <span>Calculate Your Solar Needs</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenAssistant}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl text-sm sm:text-base font-semibold clay-button-deep transition-all duration-200 whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#F6C477]" aria-hidden="true" />
                <span>Talk to Our AI Assistant</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

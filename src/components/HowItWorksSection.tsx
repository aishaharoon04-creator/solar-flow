import {
  Calculator,
  CalendarCheck,
  Cpu,
  MessageSquareText,
  SunMedium,
} from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Tell Us Your Requirements',
    description:
      'Customer shares roof size, AC count, or solar questions.',
    icon: MessageSquareText,
  },
  {
    number: '02',
    title: 'AI Understands Your Needs',
    description:
      'AI processes customer information and provides guidance.',
    icon: Cpu,
  },
  {
    number: '03',
    title: 'Get Your Solar Estimate',
    description:
      'Calculator displays estimated panels, power and budget.',
    icon: Calculator,
  },
  {
    number: '04',
    title: 'Schedule An Engineer Visit',
    description:
      'Customer books a professional site inspection.',
    icon: CalendarCheck,
  },
  {
    number: '05',
    title: 'Move Towards Solar Installation',
    description:
      'The solar team reviews the requirements and guides the customer through the next steps.',
    icon: SunMedium,
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#E9E7DC]/55 border-y border-[#182C38]/6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#355C78]">
            Effortless Process
          </p>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight text-[#182C38] [text-wrap:balance]">
            Simple Steps. Smarter Solar.
          </h2>
        </div>

        {/* Horizontal Timeline on Desktop / Vertical on Mobile */}
        <div className="mt-14 relative">
          {/* Connecting Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-[#B9D9F2] via-[#E9B65C] to-[#355C78]/40"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="relative rounded-[24px] bg-[#FFFFFF] border border-[#182C38]/8 p-6 shadow-[0_14px_34px_-18px_rgba(24,44,56,0.12)] flex flex-col"
                >
                  <div className="flex items-center justify-between lg:justify-start lg:gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#F5F3EB] border border-[#355C78]/15 flex items-center justify-center text-[#355C78] relative z-10 shadow-sm">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono-tabular text-sm font-bold text-[#E9B65C]">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display font-bold text-lg text-[#182C38] tracking-tight leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#586770] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

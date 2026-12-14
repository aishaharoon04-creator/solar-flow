import {
  Compass,
  Cpu,
  Gauge,
  Leaf,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';

const HIGHLIGHTS = [
  {
    title: 'AI-Powered Guidance',
    description:
      'Conversational solar clarity tailored to your roof geometry, cooling appliances, and local power patterns.',
    icon: Cpu,
  },
  {
    title: 'Instant Solar Estimates',
    description:
      'Real-time calculations for panel count, kilowatt capacity, daily energy yield, and transparent system budget.',
    icon: Gauge,
  },
  {
    title: 'Personalized Recommendations',
    description:
      'Systems calibrated for hybrid battery backup, on-grid net metering, or full residential independence.',
    icon: SlidersHorizontal,
  },
  {
    title: 'Professional Site Assessment',
    description:
      'Verified on-site inspections by certified solar engineers to confirm tilt, shading, and structural readiness.',
    icon: Compass,
  },
  {
    title: 'Smart Energy Solutions',
    description:
      'Architectural arrays and modular storage crafted to complement modern homes and commercial spaces.',
    icon: ShieldCheck,
  },
  {
    title: 'Sustainable Future',
    description:
      'Lower monthly utility dependence while elevating property value with clean, quiet renewable power.',
    icon: Leaf,
  },
];

export default function WhySolarFlowSection() {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#355C78]">
            Why SolarFlow AI
          </p>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight text-[#182C38] [text-wrap:balance]">
            More Than Solar. A Smarter Energy Experience.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-[26px] bg-[#FFFFFF] border border-[#182C38]/8 p-7 clay-surface transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#B9D9F2]/55 to-[#F5F3EB] border border-[#355C78]/15 flex items-center justify-center text-[#355C78] group-hover:bg-[#E9B65C] group-hover:text-[#182C38] transition-colors duration-200">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display font-bold text-xl text-[#182C38] tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#586770] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, Cpu, ShieldCheck, Sun } from 'lucide-react';

interface HeroSectionProps {
  onExploreSolutions: () => void;
  onCalculateNeeds: () => void;
}

export default function HeroSection({
  onExploreSolutions,
  onCalculateNeeds,
}: HeroSectionProps) {
  const [videoError, setVideoError] = useState(false);

  return (
    <section id="home" className="px-4 sm:px-6 lg:px-8 pt-2 pb-12 lg:pb-16">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[28px] lg:rounded-[38px] min-h-[600px] lg:min-h-[680px] flex flex-col justify-between bg-[#182C38] shadow-[0_28px_70px_-22px_rgba(24,44,56,0.35)] border border-white/50">
          {/* Background Hero Video (Uploaded 10s Solar Villa Transformation) */}
          {!videoError ? (
            <video
              src="/assets/aistudio/Solar_energy_villa_transformatio__fceff912_97a9d98b.mp4"
              poster="/src/assets/images/luxury_residential_solar_villa_1797253767890.jpg"
              autoPlay
              muted
              loop
              playsInline
              onError={() => setVideoError(true)}
              className="absolute inset-0 w-full h-full object-cover object-center"
              aria-label="Architectural villa transforming with rooftop solar panels and golden solar energy"
            />
          ) : (
            <img
              src="/src/assets/images/luxury_residential_solar_villa_1797253767890.jpg"
              alt="Modern luxury solar villa"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          )}

          {/* Subtle Ivory & Deep Blue Scrim for Guaranteed Editorial Legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#182C38]/85 via-[#182C38]/52 to-[#355C78]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#182C38]/75 via-transparent to-[#B9D9F2]/15"
          />

          {/* Top Floating Glass Architectural Overlay Pills (Right Side on Desktop) */}
          <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 lg:px-14 pt-8 sm:pt-10">
            <span className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#F6C477]">
              The Future of Clean Energy
            </span>

            <div className="hidden md:flex items-center gap-3">
              <div className="glass-panel-dark rounded-2xl px-4 py-2.5 flex items-center gap-2.5 text-white">
                <Sun className="w-4 h-4 text-[#F6C477]" aria-hidden="true" />
                <span className="text-xs font-medium tracking-tight text-[#F5F3EB]">
                  Solar Energy Generated
                </span>
              </div>
              <div className="glass-panel-dark rounded-2xl px-4 py-2.5 flex items-center gap-2.5 text-white">
                <Cpu className="w-4 h-4 text-[#B9D9F2]" aria-hidden="true" />
                <span className="text-xs font-medium tracking-tight text-[#F5F3EB]">
                  Smart Energy System
                </span>
              </div>
            </div>
          </div>

          {/* Main Editorial Hero Content */}
          <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 max-w-2xl"
            >
              <h1 className="font-display font-bold text-[#FFFFFF] text-[clamp(2.25rem,4.5vw,4.1rem)] leading-[1.06] tracking-tight [text-wrap:balance]">
                Power Your World.
                <br />
                <span className="text-[#F6C477]">Live Beyond the Grid.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#F5F3EB]/92 leading-relaxed max-w-xl">
                Discover intelligent solar solutions designed around your home, your energy needs, and your future.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreSolutions}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-semibold clay-button-gold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C477]"
                >
                  <span>Explore Solar Solutions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onCalculateNeeds}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-medium text-[#FFFFFF] bg-[#F5F3EB]/14 hover:bg-[#F5F3EB]/24 border border-[#B9D9F2]/40 backdrop-blur-md transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9D9F2]"
                >
                  <span>Calculate My Solar Needs</span>
                </button>
              </div>

              <p className="mt-7 text-xs sm:text-sm font-medium text-[#B9D9F2]/90 tracking-wide">
                Smarter Energy <span aria-hidden="true" className="mx-2 text-[#E9B65C]">·</span> Sustainable Living{' '}
                <span aria-hidden="true" className="mx-2 text-[#E9B65C]">·</span> Intelligent Solar
              </p>
            </motion.div>

            {/* Subtle Architectural Glass Panel on Right */}
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="glass-panel-dark rounded-2xl p-4 sm:p-5 max-w-xs w-full">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#E9B65C]/20 border border-[#E9B65C]/40 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 text-[#F6C477]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#F5F3EB]">
                      Clean Energy Indicator
                    </p>
                    <p className="text-xs text-[#B9D9F2]/85 mt-0.5">
                      Architectural PV array &amp; smart load balancing
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Scroll Indicator */}
          <div className="relative z-10 pb-5 flex justify-center">
            <button
              type="button"
              onClick={onExploreSolutions}
              aria-label="Scroll to solar showcase"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F3EB]/75 hover:text-[#F6C477] transition-colors cursor-pointer py-1 px-3 rounded-lg"
            >
              <span>Scroll to explore</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

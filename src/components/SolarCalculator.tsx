import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BatteryCharging,
  Calculator,
  Loader2,
  Ruler,
  Sun,
  Wind,
  Zap,
} from 'lucide-react';
import { calculateSolarSystem, type CalculatorResult } from '../lib/solarApi';
import SolarRooftop3D from './SolarRooftop3D';

interface SolarCalculatorProps {
  onVerifyQuote: (result: CalculatorResult) => void;
}

type CalcMode = 'roof' | 'ac';

export default function SolarCalculator({ onVerifyQuote }: SolarCalculatorProps) {
  const [mode, setMode] = useState<CalcMode>('roof');
  const [roofLength, setRoofLength] = useState('25');
  const [roofWidth, setRoofWidth] = useState('20');
  const [acCount, setAcCount] = useState(2);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (mode === 'roof') {
      const lengthNum = Number(roofLength);
      const widthNum = Number(roofWidth);
      if (!Number.isFinite(lengthNum) || lengthNum <= 0 || !Number.isFinite(widthNum) || widthNum <= 0) {
        setErrorMsg('Please enter valid positive numbers for both Roof Length and Roof Width.');
        return;
      }

      setIsLoading(true);
      try {
        const res = await calculateSolarSystem({
          action: 'calculator',
          mode: 'roof',
          roof_length: lengthNum,
          roof_width: widthNum,
        });
        setResult(res);
      } catch (err) {
        setErrorMsg(
          err instanceof Error ? err.message : 'Unable to calculate solar requirements right now.'
        );
      } finally {
        setIsLoading(false);
      }
    } else {
      if (acCount < 1 || acCount > 6) {
        setErrorMsg('Please select between 1 and 6 inverter ACs.');
        return;
      }

      setIsLoading(true);
      try {
        const res = await calculateSolarSystem({
          action: 'calculator',
          mode: 'ac',
          ac_count: acCount,
        });
        setResult(res);
      } catch (err) {
        setErrorMsg(
          err instanceof Error ? err.message : 'Unable to calculate solar requirements right now.'
        );
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <section
      id="calculator"
      className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#E9E7DC]/55 border-y border-[#182C38]/6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#355C78]">
            Smart Estimation Engine
          </p>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight text-[#182C38] [text-wrap:balance]">
            Discover Your Solar Potential.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#586770] leading-relaxed">
            Tell us about your home. We&apos;ll help you understand your solar requirements.
          </p>
        </div>

        {/* Large Architectural Calculator Card */}
        <div className="mt-12 rounded-[32px] bg-[#FFFFFF] border border-[#182C38]/10 shadow-[0_24px_60px_-24px_rgba(24,44,56,0.16)] p-6 sm:p-10">
          {/* Segmented Mode Toggle */}
          <div className="flex justify-center">
            <div
              role="tablist"
              aria-label="Calculator estimation method"
              className="inline-flex p-1.5 rounded-2xl bg-[#E9E7DC] border border-[#182C38]/8 gap-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'roof'}
                onClick={() => {
                  setMode('roof');
                  setErrorMsg(null);
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  mode === 'roof'
                    ? 'bg-[#355C78] text-[#FFFFFF] shadow-sm'
                    : 'text-[#182C38]/75 hover:text-[#182C38]'
                }`}
              >
                <Ruler className="w-4 h-4" aria-hidden="true" />
                <span>Option A: By Roof Size</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'ac'}
                onClick={() => {
                  setMode('ac');
                  setErrorMsg(null);
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  mode === 'ac'
                    ? 'bg-[#355C78] text-[#FFFFFF] shadow-sm'
                    : 'text-[#182C38]/75 hover:text-[#182C38]'
                }`}
              >
                <Wind className="w-4 h-4" aria-hidden="true" />
                <span>Option B: By AC Count</span>
              </button>
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={handleCalculate} className="mt-8">
            {mode === 'roof' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
                <div>
                  <label
                    htmlFor="roof-length"
                    className="block text-sm font-semibold text-[#182C38] mb-2"
                  >
                    Roof Length (ft)
                  </label>
                  <input
                    id="roof-length"
                    type="number"
                    min="1"
                    step="any"
                    required
                    value={roofLength}
                    onChange={(e) => setRoofLength(e.target.value)}
                    placeholder="e.g. 25"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#F5F3EB] border border-[#182C38]/12 font-mono-tabular text-base text-[#182C38] focus:outline-none focus:border-[#355C78] focus:ring-2 focus:ring-[#B9D9F2]/70"
                  />
                </div>
                <div>
                  <label
                    htmlFor="roof-width"
                    className="block text-sm font-semibold text-[#182C38] mb-2"
                  >
                    Roof Width (ft)
                  </label>
                  <input
                    id="roof-width"
                    type="number"
                    min="1"
                    step="any"
                    required
                    value={roofWidth}
                    onChange={(e) => setRoofWidth(e.target.value)}
                    placeholder="e.g. 20"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#F5F3EB] border border-[#182C38]/12 font-mono-tabular text-base text-[#182C38] focus:outline-none focus:border-[#355C78] focus:ring-2 focus:ring-[#B9D9F2]/70"
                  />
                </div>
              </div>
            ) : (
              <div className="max-w-xl mx-auto">
                <div className="flex items-center justify-between mb-3">
                  <label
                    htmlFor="ac-count-range"
                    className="text-sm font-semibold text-[#182C38]"
                  >
                    Number of 1.5-ton inverter ACs
                  </label>
                  <span className="font-mono-tabular text-base font-bold text-[#355C78]">
                    {acCount} AC{acCount > 1 ? 's' : ''}
                  </span>
                </div>

                <div className="grid grid-cols-6 gap-2 mb-4">
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setAcCount(num)}
                      className={`py-3 rounded-xl font-mono-tabular text-sm font-semibold border transition-all cursor-pointer ${
                        acCount === num
                          ? 'bg-[#355C78] text-[#FFFFFF] border-[#355C78] shadow-sm'
                          : 'bg-[#F5F3EB] text-[#182C38] border-[#182C38]/10 hover:bg-[#B9D9F2]/35'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>

                <input
                  id="ac-count-range"
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={acCount}
                  onChange={(e) => setAcCount(Number(e.target.value))}
                  className="w-full accent-[#355C78] cursor-pointer"
                />
              </div>
            )}

            <div className="mt-7 flex justify-center">
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl text-sm sm:text-base font-semibold clay-button-gold transition-all duration-200 disabled:opacity-60 cursor-pointer whitespace-nowrap"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Calculating Solar Estimate…</span>
                  </>
                ) : (
                  <>
                    <Calculator className="w-4 h-4" aria-hidden="true" />
                    <span>Calculate Solar Estimate</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Error Display */}
          {errorMsg && (
            <div
              role="alert"
              className="mt-8 rounded-2xl bg-[#F5F3EB] border border-[#355C78]/25 p-4 sm:p-5 flex items-start gap-3 max-w-2xl mx-auto"
            >
              <AlertCircle className="w-5 h-5 text-[#355C78] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-semibold text-[#182C38]">Calculation could not be completed</p>
                <p className="text-[#586770] mt-1">{errorMsg}</p>
              </div>
            </div>
          )}

          {/* Loading Skeleton */}
          {isLoading && (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-28 rounded-2xl bg-[#F5F3EB] border border-[#182C38]/6"
                />
              ))}
            </div>
          )}

          {/* Results + 3D Rooftop Preview */}
          {!isLoading && result && (
            <div className="mt-10 pt-10 border-t border-[#182C38]/10 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                <div className="rounded-2xl p-5 bg-[#F5F3EB] border border-[#182C38]/8">
                  <div className="flex items-center justify-between text-[#355C78]">
                    <span className="text-xs font-semibold">Panels Needed / Fit</span>
                    <Sun className="w-4 h-4 text-[#E9B65C]" aria-hidden="true" />
                  </div>
                  <p className="mt-3 font-mono-tabular text-2xl sm:text-3xl font-bold text-[#182C38]">
                    {result.panels_count}
                  </p>
                </div>

                <div className="rounded-2xl p-5 bg-[#B9D9F2]/30 border border-[#355C78]/12">
                  <div className="flex items-center justify-between text-[#355C78]">
                    <span className="text-xs font-semibold">System Power</span>
                    <Zap className="w-4 h-4 text-[#355C78]" aria-hidden="true" />
                  </div>
                  <p className="mt-3 font-mono-tabular text-2xl sm:text-3xl font-bold text-[#182C38]">
                    {result.system_kw} kW
                  </p>
                </div>

                <div className="rounded-2xl p-5 bg-[#F5F3EB] border border-[#182C38]/8">
                  <div className="flex items-center justify-between text-[#355C78]">
                    <span className="text-xs font-semibold">Daily Electricity</span>
                    <BatteryCharging className="w-4 h-4 text-[#E9B65C]" aria-hidden="true" />
                  </div>
                  <p className="mt-3 font-mono-tabular text-2xl sm:text-3xl font-bold text-[#182C38]">
                    {result.daily_units} Units/Day
                  </p>
                </div>

                <div className="rounded-2xl p-5 bg-[#F6C477]/22 border border-[#E9B65C]/35">
                  <div className="flex items-center justify-between text-[#355C78]">
                    <span className="text-xs font-semibold">Estimated Budget</span>
                    <Calculator className="w-4 h-4 text-[#355C78]" aria-hidden="true" />
                  </div>
                  <p className="mt-3 font-mono-tabular text-xl sm:text-2xl font-bold text-[#182C38]">
                    {result.estimated_budget}
                  </p>
                </div>
              </div>

              {/* Interactive 3D Solar Rooftop Visualization */}
              <SolarRooftop3D
                panelsCount={result.panels_count}
                systemKw={result.system_kw}
              />

              {/* Next Step Verification CTA */}
              <div className="rounded-2xl bg-[#F5F3EB] border border-[#182C38]/10 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-display font-bold text-lg text-[#182C38]">
                    Ready to take the next step?
                  </p>
                  <p className="text-sm text-[#586770] mt-0.5">
                    Our solar engineer will inspect your roof structure, shading, and inverter placement.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onVerifyQuote(result)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold clay-button-deep transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Book Engineer to Verify This Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

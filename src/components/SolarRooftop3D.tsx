import { useState } from 'react';
import { Sun } from 'lucide-react';

interface SolarRooftop3DProps {
  panelsCount: number;
  systemKw?: number | string;
}

export default function SolarRooftop3D({ panelsCount, systemKw }: SolarRooftop3DProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const visiblePanels = Math.min(Math.max(panelsCount, 1), 32);
  const cols = visiblePanels <= 8 ? 4 : visiblePanels <= 18 ? 6 : 8;
  const rows = Math.ceil(visiblePanels / cols);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: ny * -8, y: nx * 10 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative rounded-[24px] overflow-hidden bg-gradient-to-br from-[#182C38] via-[#26465C] to-[#355C78] p-6 sm:p-8 border border-[#B9D9F2]/25 shadow-[0_24px_50px_-20px_rgba(24,44,56,0.45)]"
    >
      {/* Subtle Golden Solar Glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#F6C477]/25 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#B9D9F2]/18 blur-3xl pointer-events-none"
      />

      {/* Top Info Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#E9B65C]/20 border border-[#F6C477]/45 flex items-center justify-center">
            <Sun className="w-4 h-4 text-[#F6C477]" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#FFFFFF]">
              3D Architectural Rooftop Array Preview
            </p>
            <p className="text-xs text-[#B9D9F2]/85">
              Hover to inspect elevation · Golden cells indicate active solar capture
            </p>
          </div>
        </div>

        <div className="px-4 py-2 rounded-xl bg-[#F5F3EB]/12 border border-[#F6C477]/40 backdrop-blur-sm">
          <span className="font-mono-tabular text-sm font-semibold text-[#F6C477]">
            {panelsCount} Solar Panel{panelsCount === 1 ? '' : 's'}
          </span>
          {systemKw !== undefined && (
            <span className="font-mono-tabular text-xs text-[#B9D9F2] ml-2">
              · {systemKw} kW
            </span>
          )}
        </div>
      </div>

      {/* Interactive 3D Architectural House & Illuminated Solar Roof */}
      <div
        className="relative z-10 flex items-center justify-center py-6 sm:py-8"
        style={{ perspective: '1100px' }}
      >
        <div
          className="transition-transform duration-300 ease-out w-full max-w-2xl"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Sculpted Modern Architectural Roof Plane */}
          <div className="relative mx-auto rounded-2xl bg-gradient-to-b from-[#E9E7DC] to-[#D6D3C6] p-4 sm:p-5 shadow-[0_24px_45px_-12px_rgba(0,0,0,0.5)] border border-white/60">
            <div className="rounded-xl bg-[#14242E] p-3 sm:p-4 border border-[#355C78]/60 shadow-inner">
              <div
                className="grid gap-1.5 sm:gap-2"
                style={{
                  gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: visiblePanels }).map((_, idx) => (
                  <div
                    key={idx}
                    className="group relative aspect-[1.45/1] rounded-[4px] bg-gradient-to-br from-[#23435A] via-[#1B3548] to-[#122634] border border-[#B9D9F2]/40 overflow-hidden shadow-[0_0_14px_rgba(246,196,119,0.18)]"
                    style={{
                      animationDelay: `${(idx % 6) * 120}ms`,
                    }}
                  >
                    {/* Subtle PV Cell Grid */}
                    <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 opacity-30">
                      <div className="border-r border-b border-[#B9D9F2]/40" />
                      <div className="border-r border-b border-[#B9D9F2]/40" />
                      <div className="border-b border-[#B9D9F2]/40" />
                      <div className="border-r border-[#B9D9F2]/40" />
                      <div className="border-r border-[#B9D9F2]/40" />
                      <div />
                    </div>
                    {/* Subtle Golden Solar Illumination */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#F6C477]/15 to-[#E9B65C]/30 opacity-80" />
                  </div>
                ))}
              </div>
              {panelsCount > 32 && (
                <p className="mt-2.5 text-center font-mono-tabular text-xs text-[#F6C477]">
                  + {panelsCount - 32} additional panels configured across extended roof zone
                </p>
              )}
            </div>

            {/* Modern Architectural Villa Facade Below Roof */}
            <div className="mt-3 rounded-xl bg-gradient-to-b from-[#F5F3EB] to-[#E9E7DC] h-20 sm:h-24 px-4 sm:px-6 flex items-end justify-between border border-[#182C38]/10 overflow-hidden relative">
              {/* Warm Interior Glass Bays */}
              <div className="w-[30%] h-14 sm:h-16 bg-gradient-to-t from-[#F6C477]/75 via-[#E9B65C]/45 to-[#B9D9F2]/50 rounded-t-md border-x border-t border-[#182C38]/25" />
              <div className="w-[36%] h-16 sm:h-20 bg-gradient-to-t from-[#F6C477]/85 via-[#E9B65C]/50 to-[#B9D9F2]/40 rounded-t-md border-x border-t border-[#182C38]/25 flex items-center justify-center">
                <span className="font-mono-tabular text-[11px] font-semibold text-[#182C38]/75">
                  {rows} × {cols} ARRAY
                </span>
              </div>
              <div className="w-[24%] h-14 sm:h-16 bg-gradient-to-t from-[#B9D9F2]/55 to-[#355C78]/30 rounded-t-md border-x border-t border-[#182C38]/25" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

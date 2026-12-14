import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Solutions', id: 'solutions' },
  { label: 'Solar Calculator', id: 'calculator' },
  { label: 'AI Assistant', id: 'assistant' },
  { label: 'How It Works', id: 'how-it-works' },
  { label: 'Contact', id: 'booking' },
];

export function SolarBrandMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="16" cy="16" r="14.5" fill="#182C38" />
      <circle cx="16" cy="14" r="5" fill="#E9B65C" />
      <path
        d="M16 5V7.5M16 20.5V23M7 14H9.5M22.5 14H25M9.6 7.6L11.4 9.4M20.6 18.6L22.4 20.4M22.4 7.6L20.6 9.4M11.4 18.6L9.6 20.4"
        stroke="#F6C477"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M7.5 23.5C10.5 21.5 21.5 21.5 24.5 23.5"
        stroke="#B9D9F2"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 px-4 sm:px-6 lg:px-8 pt-3 pb-2 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <div className="glass-panel rounded-2xl px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Brand Mark & Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#355C78] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SolarBrandMark />
            <span className="font-display font-bold text-[17px] tracking-tight text-[#182C38] whitespace-nowrap shrink-0">
              SolarFlow AI
            </span>
          </button>

          {/* Zone 2: Single-line Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="text-sm font-medium text-[#182C38]/80 hover:text-[#182C38] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#E9B65C] hover:after:w-full after:transition-all after:duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#355C78] rounded"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Primary CTA & Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('calculator')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold clay-button-deep transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#182C38]"
            >
              <span>Get Solar Estimate</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#E9E7DC]/80 text-[#182C38] hover:bg-[#B9D9F2]/50 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-2 glass-panel rounded-2xl p-4 shadow-xl">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#182C38] hover:bg-[#B9D9F2]/35 transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-2 mt-2 border-t border-[#182C38]/10">
                <button
                  type="button"
                  onClick={() => handleLinkClick('calculator')}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold clay-button-gold transition-all cursor-pointer"
                >
                  <span>Get Solar Estimate</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

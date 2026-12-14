import { useState } from 'react';
import {
  Check,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Settings,
} from 'lucide-react';
import {
  DEFAULT_WEBHOOK_URL,
  getWebhookUrl,
  resetWebhookUrl,
  setWebhookUrl,
} from '../lib/solarApi';
import { SolarBrandMark } from './Navbar';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [webhookInput, setWebhookInput] = useState(() => getWebhookUrl());
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveWebhook = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = setWebhookUrl(webhookInput);
    setWebhookInput(updated);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleResetWebhook = () => {
    const def = resetWebhookUrl();
    setWebhookInput(def);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <footer className="bg-[#182C38] text-[#F5F3EB] pt-16 pb-10 px-4 sm:px-6 lg:px-8 border-t border-[#355C78]/40">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#B9D9F2]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2.5 text-left cursor-pointer"
            >
              <SolarBrandMark />
              <span className="font-display font-bold text-xl tracking-tight text-[#FFFFFF]">
                SolarFlow AI
              </span>
            </button>
            <p className="mt-4 text-sm text-[#B9D9F2]/80 leading-relaxed max-w-sm">
              Making solar energy simpler, smarter, and more accessible through intelligent technology.
            </p>

            {/* Subtle Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
                aria-label="SolarFlow AI Website"
                className="w-9 h-9 rounded-xl bg-[#355C78]/50 border border-[#B9D9F2]/20 flex items-center justify-center text-[#B9D9F2] hover:text-[#F6C477] hover:border-[#F6C477]/50 transition-colors"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#assistant"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('assistant');
                }}
                aria-label="SolarFlow AI LinkedIn"
                className="w-9 h-9 rounded-xl bg-[#355C78]/50 border border-[#B9D9F2]/20 flex items-center justify-center text-[#B9D9F2] hover:text-[#F6C477] hover:border-[#F6C477]/50 transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 1 — Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-sm text-[#F6C477] tracking-wide">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F3EB]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#F6C477] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('solutions')}
                  className="hover:text-[#F6C477] transition-colors cursor-pointer"
                >
                  Solar Solutions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('how-it-works')}
                  className="hover:text-[#F6C477] transition-colors cursor-pointer"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('solutions')}
                  className="hover:text-[#F6C477] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2 — Smart Tools */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-sm text-[#F6C477] tracking-wide">
              Smart Tools
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F3EB]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('assistant')}
                  className="hover:text-[#F6C477] transition-colors cursor-pointer"
                >
                  AI Solar Assistant
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('calculator')}
                  className="hover:text-[#F6C477] transition-colors cursor-pointer"
                >
                  Solar Calculator
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="hover:text-[#F6C477] transition-colors cursor-pointer"
                >
                  Book Site Visit
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-sm text-[#F6C477] tracking-wide">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F5F3EB]/80">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B9D9F2] shrink-0" aria-hidden="true" />
                <span>hello@solarflow-ai.example</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B9D9F2] shrink-0" aria-hidden="true" />
                <span className="font-mono-tabular">+1 (800) 555-0194</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#B9D9F2] shrink-0" aria-hidden="true" />
                <span>Clean Energy Innovation District</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Optional Webhook Endpoint Configuration */}
        <div className="pt-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#B9D9F2]/75">
            <p>© 2026 SolarFlow AI. All Rights Reserved.</p>

            <button
              type="button"
              onClick={() => setSettingsOpen((prev) => !prev)}
              aria-expanded={settingsOpen}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#355C78]/45 border border-[#B9D9F2]/20 text-[#F5F3EB]/90 hover:border-[#F6C477]/50 transition-colors cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5 text-[#F6C477]" aria-hidden="true" />
              <span>Webhook Settings</span>
            </button>
          </div>

          {settingsOpen && (
            <form
              onSubmit={handleSaveWebhook}
              className="rounded-2xl bg-[#355C78]/35 border border-[#B9D9F2]/20 p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
            >
              <div className="flex-1">
                <label
                  htmlFor="webhook-url-input"
                  className="block text-xs font-semibold text-[#F6C477] mb-1.5"
                >
                  n8n Webhook Endpoint URL (saved in browser localStorage)
                </label>
                <input
                  id="webhook-url-input"
                  type="url"
                  required
                  value={webhookInput}
                  onChange={(e) => setWebhookInput(e.target.value)}
                  placeholder={DEFAULT_WEBHOOK_URL}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#182C38] border border-[#B9D9F2]/25 font-mono-tabular text-xs text-[#FFFFFF] focus:outline-none focus:border-[#F6C477]"
                />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#E9B65C] text-[#182C38] hover:bg-[#F6C477] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {savedNotice ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <span>Save Endpoint</span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleResetWebhook}
                  title="Reset to default SolarFlow webhook URL"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium bg-[#182C38] text-[#B9D9F2] border border-[#B9D9F2]/25 hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </footer>
  );
}

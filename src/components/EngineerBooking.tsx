import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Loader2,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import {
  bookEngineerVisit,
  type BookVisitResult,
  type CalculatorResult,
} from '../lib/solarApi';

interface EngineerBookingProps {
  prefilledQuote: CalculatorResult | null;
  onReturnHome: () => void;
}

export default function EngineerBooking({
  prefilledQuote,
  onReturnHome,
}: EngineerBookingProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [details, setDetails] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookVisitResult | null>(null);

  useEffect(() => {
    if (prefilledQuote) {
      setDetails(
        `Quote Summary: ${prefilledQuote.panels_count} solar panels (${prefilledQuote.system_kw} kW, ${prefilledQuote.daily_units} Units/Day), Estimated Budget: ${prefilledQuote.estimated_budget}.`
      );
      setConfirmation(null);
    }
  }, [prefilledQuote]);

  const todayIso = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (customerName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (phone.trim().length < 7) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (city.trim().length < 2) {
      setErrorMsg('Please enter your city.');
      return;
    }
    if (!preferredDate) {
      setErrorMsg('Please choose a preferred visit date.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await bookEngineerVisit({
        action: 'book_visit',
        customer_name: customerName.trim(),
        phone: phone.trim(),
        city: city.trim(),
        preferred_date: preferredDate,
        details: details.trim(),
        panels_count: prefilledQuote?.panels_count ?? 0,
        estimated_budget: prefilledQuote?.estimated_budget ?? '',
      });
      setConfirmation(res);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to submit your engineer visit request right now.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="booking" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#355C78]">
            Professional Rooftop Inspection
          </p>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight text-[#182C38] [text-wrap:balance]">
            Let&apos;s Bring Solar Energy To Your Home.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#586770] leading-relaxed">
            Schedule a free rooftop inspection with our solar expert.
          </p>
        </div>

        <div className="mt-12 rounded-[32px] bg-[#FFFFFF] border border-[#182C38]/10 shadow-[0_24px_60px_-24px_rgba(24,44,56,0.16)] p-6 sm:p-10">
          {confirmation && confirmation.success === true ? (
            <div className="py-6 text-center max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-[#182C38] text-[#F6C477] flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>

              <p className="mt-5 text-xs font-semibold tracking-[0.12em] text-[#355C78]">
                Booking Confirmed
              </p>
              <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#182C38]">
                Engineer Visit Scheduled
              </h3>
              <p className="mt-3 text-base text-[#586770] leading-relaxed">
                {confirmation.message}
              </p>

              <div className="mt-6 rounded-2xl bg-[#F5F3EB] border border-[#182C38]/10 p-5 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#586770]">
                  Reference Booking ID
                </span>
                <span className="font-mono-tabular text-base font-bold text-[#182C38]">
                  {confirmation.booking_id}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={onReturnHome}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold clay-button-deep transition-all cursor-pointer"
                >
                  <span>Return to Homepage</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold bg-[#F5F3EB] text-[#182C38] border border-[#182C38]/12 hover:bg-[#E9E7DC] transition-all cursor-pointer"
                >
                  <span>Schedule Another Visit</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {prefilledQuote && (
                <div className="rounded-2xl bg-[#B9D9F2]/30 border border-[#355C78]/18 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#355C78]">
                      Attached Solar Estimate
                    </p>
                    <p className="text-sm font-medium text-[#182C38] mt-0.5 font-mono-tabular">
                      {prefilledQuote.panels_count} Panels · {prefilledQuote.system_kw} kW · Est. {prefilledQuote.estimated_budget}
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-semibold text-[#182C38] mb-2"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      className="w-4 h-4 text-[#73818A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-name"
                      name="customer_name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#F5F3EB] border border-[#182C38]/12 text-sm text-[#182C38] placeholder:text-[#73818A] focus:outline-none focus:border-[#355C78] focus:ring-2 focus:ring-[#B9D9F2]/70"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-sm font-semibold text-[#182C38] mb-2"
                  >
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      className="w-4 h-4 text-[#73818A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 234-5678"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#F5F3EB] border border-[#182C38]/12 font-mono-tabular text-sm text-[#182C38] placeholder:text-[#73818A] focus:outline-none focus:border-[#355C78] focus:ring-2 focus:ring-[#B9D9F2]/70"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-city"
                    className="block text-sm font-semibold text-[#182C38] mb-2"
                  >
                    City
                  </label>
                  <div className="relative">
                    <MapPin
                      className="w-4 h-4 text-[#73818A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-city"
                      name="city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City or neighborhood"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#F5F3EB] border border-[#182C38]/12 text-sm text-[#182C38] placeholder:text-[#73818A] focus:outline-none focus:border-[#355C78] focus:ring-2 focus:ring-[#B9D9F2]/70"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-semibold text-[#182C38] mb-2"
                  >
                    Preferred Visit Date
                  </label>
                  <div className="relative">
                    <Calendar
                      className="w-4 h-4 text-[#73818A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="booking-date"
                      name="preferred_date"
                      type="date"
                      required
                      min={todayIso}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#F5F3EB] border border-[#182C38]/12 font-mono-tabular text-sm text-[#182C38] focus:outline-none focus:border-[#355C78] focus:ring-2 focus:ring-[#B9D9F2]/70"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-details"
                  className="block text-sm font-semibold text-[#182C38] mb-2"
                >
                  Optional Notes / Quote Summary
                </label>
                <textarea
                  id="booking-details"
                  name="details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share roof type, shading considerations, or your calculated quote details…"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#F5F3EB] border border-[#182C38]/12 text-sm text-[#182C38] placeholder:text-[#73818A] focus:outline-none focus:border-[#355C78] focus:ring-2 focus:ring-[#B9D9F2]/70 resize-y"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-2xl bg-[#F5F3EB] border border-[#355C78]/25 p-4 flex items-start gap-3 text-sm"
                >
                  <AlertCircle className="w-5 h-5 text-[#355C78] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#182C38]">Unable to confirm booking</p>
                    <p className="text-[#586770] mt-0.5">{errorMsg}</p>
                  </div>
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl text-sm sm:text-base font-semibold clay-button-gold transition-all duration-200 disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Confirming Visit…</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm Engineer Visit</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

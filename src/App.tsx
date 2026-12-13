import { useEffect, useState } from 'react';
import { ChevronRight, ShieldCheck, TreePine, X } from 'lucide-react';
import { CountdownTimer } from './components/CountdownTimer';
import { EmbeddedOptInForm } from './components/EmbeddedOptInForm';
import { SnowfallOverlay } from './components/SnowfallOverlay';

export default function App() {
  const [isOptInOpen, setIsOptInOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOptInOpen(false);
        setIsPrivacyOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col justify-center overflow-x-hidden bg-[#06120D] text-white">
      {/* Subtle Holiday Snowfall & Evergreen Vignette */}
      <SnowfallOverlay />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(20,56,40,0.45)_0%,_rgba(6,18,13,0)_65%)]"
        aria-hidden="true"
      />

      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-12 sm:py-16 text-center">
        {/* Christmas Eyebrow / Pre-Headline */}
        <p
          className="font-display font-semibold uppercase tracking-wide text-[#E6B84C]"
          style={{ fontSize: 'clamp(1.25rem, 2.3vw, 1.85rem)' }}
        >
          Christmas Edition · Limited Until January 1st...
        </p>

        {/* Bold Condensed Centered Offer Headline */}
        <h1
          className="mt-3 max-w-3xl font-display font-bold uppercase leading-[1.08] tracking-tight text-white [text-wrap:balance]"
          style={{ fontSize: 'clamp(2rem, 4.1vw, 3.35rem)' }}
        >
          In the next 60 seconds I am going to show you a secret system that you can start using to
          make your first $1,000 online in just 3 months or I will give you double back your money.
        </h1>

        {/* January 1st Countdown Timer */}
        <div className="mt-7 w-full">
          <CountdownTimer />
        </div>

        {/* Full-Width Centered Squeeze CTA Button */}
        <div className="mt-7 w-full max-w-2xl">
          <button
            type="button"
            onClick={() => setIsOptInOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#B91C1C] px-6 py-4 font-display text-lg sm:text-2xl font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#D12323] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6B84C] cursor-pointer"
          >
            <ChevronRight className="h-6 w-6 shrink-0 stroke-[3]" />
            <span>Click Here &amp; Tell Me Where To Send The System</span>
          </button>
        </div>

        {/* P.S. Email Reminder */}
        <p className="mt-4 max-w-xl text-sm sm:text-base font-medium text-[#D2DFD8]">
          <span className="font-semibold text-[#E6B84C]">Ps.</span> Use your best email so you
          don&apos;t miss any update on this challenge.
        </p>

        {/* Compact Centered Brand Lockup & Quiet Footer (matching reference layout) */}
        <footer className="mt-10 flex flex-col items-center gap-2.5 text-center">
          <div className="inline-flex items-center gap-2 font-display text-base font-bold uppercase tracking-wider text-[#E6B84C]">
            <TreePine className="h-4 w-4 shrink-0 text-[#E6B84C]" aria-hidden="true" />
            <span>Winter $1K Challenge</span>
          </div>

          <div className="space-y-0.5 text-xs text-[#8DA89A]">
            <p>Christmas Holiday Cohort · Double-Your-Money-Back Guarantee</p>
            <p>Offer Closes Midnight January 1st</p>
          </div>

          <button
            type="button"
            onClick={() => setIsPrivacyOpen(true)}
            className="text-xs font-medium text-[#E6B84C] hover:underline underline-offset-4 cursor-pointer"
          >
            Privacy Policy
          </button>
        </footer>
      </main>

      {/* Two-Step Opt-In Modal (Kept mounted in DOM so external script preloads cleanly) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="optin-modal-title"
        aria-hidden={!isOptInOpen}
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-150 ${
          isOptInOpen
            ? 'visible opacity-100 pointer-events-auto'
            : 'invisible opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-xs"
          onClick={() => setIsOptInOpen(false)}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-[#DFD6C3] bg-white text-[#0E241C] shadow-2xl">
          <div
            className="h-1.5 w-full bg-gradient-to-r from-[#B91C1C] via-[#D4A353] to-[#123D2B]"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={() => setIsOptInOpen(false)}
            aria-label="Close registration form"
            className="absolute right-3.5 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#4A5C53] hover:bg-[#F3EDE0] hover:text-[#0E241C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-wide text-[#B91C1C]">
              Christmas Challenge · Step 2 of 2
            </p>
            <h2
              id="optin-modal-title"
              className="mt-1.5 pr-8 font-display text-2xl sm:text-3xl font-bold uppercase leading-tight text-[#0E241C]"
            >
              Tell Me Where To Send The Secret System
            </h2>
            <p className="mt-2 text-sm text-[#4A5C53]">
              Enter your details below to unlock the $1,000 in 3 months system before January 1st.
            </p>

            <div className="mt-5">
              <EmbeddedOptInForm />
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#E5DEC9] bg-[#FAF7F2] px-4 py-3 text-left">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#123D2B]" />
              <p className="text-xs sm:text-sm font-medium text-[#0E241C]">
                <span className="font-bold text-[#B91C1C]">Ps.</span> Use your best email so you
                don&apos;t miss any update on this challenge.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      {isPrivacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-xs"
            onClick={() => setIsPrivacyOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-md rounded-xl border border-[#1E3B2E] bg-[#0B1C14] p-6 text-left text-[#D2DFD8] shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-[#1E3B2E] pb-3">
              <h2 id="privacy-modal-title" className="font-display text-xl font-bold text-white">
                Privacy Policy
              </h2>
              <button
                type="button"
                onClick={() => setIsPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#8DA89A] hover:bg-[#133022] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              <p>
                Your email address is used strictly to deliver access to the secret system and
                updates related to the 3-month $1,000 challenge.
              </p>
              <p>
                We respect your inbox, never sell or rent your contact information, and include a
                one-click unsubscribe link in every message.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

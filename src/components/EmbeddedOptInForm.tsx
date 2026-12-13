import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Mail } from 'lucide-react';

const SCRIPT_ID = 'form-script-tag-26508590';
const SCRIPT_SRC =
  'https://www.emmanuelifennna.com.ng/public/remote/page/4768241767b3d36448265e7f2c0b0747c18494a5.js';

export function EmbeddedOptInForm() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loadState, setLoadState] = useState<'loading' | 'loaded' | 'error'>('loading');

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear previous mount if effect re-runs
    container.innerHTML = '';
    setLoadState('loading');

    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.src = SCRIPT_SRC;
    script.async = true;

    const markLoadedIfRendered = () => {
      const hasRenderedElement = Array.from(container.children).some(
        (child) => child.tagName.toLowerCase() !== 'script',
      );
      if (hasRenderedElement) {
        setLoadState('loaded');
      }
    };

    const observer = new MutationObserver(() => {
      markLoadedIfRendered();
    });
    observer.observe(container, { childList: true, subtree: true });

    script.onload = () => {
      setLoadState('loaded');
    };

    script.onerror = () => {
      setLoadState('error');
    };

    container.appendChild(script);

    const fallbackTimer = window.setTimeout(() => {
      markLoadedIfRendered();
    }, 3500);

    return () => {
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="w-full">
      {loadState === 'loading' && (
        <div
          className="mb-3 flex items-center gap-2.5 rounded-lg border border-[#E5DEC9] bg-[#FAF7F2] px-4 py-3 text-sm text-[#4A5C53]"
          aria-live="polite"
        >
          <Mail className="h-4 w-4 shrink-0 text-[#9E1B24]" />
          <span>Loading your challenge registration form...</span>
        </div>
      )}

      {loadState === 'error' && (
        <div
          className="mb-3 rounded-lg border border-[#E6B8B8] bg-[#FDF5F5] p-4 text-sm text-[#6B1D23]"
          role="alert"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9E1B24]" />
            <div>
              <p className="font-semibold">Unable to load the registration form</p>
              <p className="mt-1 text-xs leading-relaxed text-[#7A353A]">
                A browser privacy extension or network filter may be blocking the embedded form
                script. Please disable content blockers for this page and refresh to register.
              </p>
            </div>
          </div>
        </div>
      )}

      <div
        ref={containerRef}
        id="optin-form-embed-slot"
        className="min-h-[120px] w-full text-[#11241C]"
      />
    </div>
  );
}

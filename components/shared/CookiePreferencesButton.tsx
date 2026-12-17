'use client';

import { useEffect, useState } from 'react';

// Osano's public API (loaded by the script in app/layout.tsx).
type OsanoCm = {
  mode?: string;
  showDrawer: (type: string) => void;
  addEventListener?: (event: string, callback: () => void) => void;
  removeEventListener?: (event: string, callback: () => void) => void;
};

declare global {
  interface Window {
    Osano?: { cm?: OsanoCm };
  }
}

// Listener mode: Osano only discovers cookies and shows no UI, so there is nothing to reopen.
const NO_UI_MODES = ['debug', 'listener'];

// Reopens the Osano cookie preferences. Renders nothing when Osano isn't loaded (no NEXT_PUBLIC_OSANO_SCRIPT_URL)
// or runs in Listener mode.
export function CookiePreferencesButton({ className }: { className?: string }) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const cm = window.Osano?.cm;
    if (!cm) return;
    // Osano sets its real mode when it finishes initializing, which can be after hydration.
    const update = () => setAvailable(!NO_UI_MODES.includes(cm.mode ?? ''));
    update();
    cm.addEventListener?.('osano-cm-initialized', update);
    return () => cm.removeEventListener?.('osano-cm-initialized', update);
  }, []);

  if (!available) return null;

  return (
    <button
      type="button"
      onClick={() => window.Osano?.cm?.showDrawer('osano-cm-dom-info-dialog-open')}
      className={className}
    >
      Cookie preferences
    </button>
  );
}

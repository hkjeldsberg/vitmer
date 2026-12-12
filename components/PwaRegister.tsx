'use client';

import { useEffect } from 'react';

/**
 * PwaRegister — installerer service workeren for «offline-journalen»
 * (FEATURES_V2 §4.1). Kun i produksjon: i dev vil en SW ellers cache
 * og forvirre hot reload. Feiler registreringen, virker journalen
 * likevel — dette er en forsterkning, ikke en avhengighet.
 */
export function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    if (!('serviceWorker' in navigator)) return;

    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* Stille feil — offline er bonus, ikke krav. */
    });
  }, []);

  return null;
}
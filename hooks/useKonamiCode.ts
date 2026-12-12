'use client';

import { useEffect, useRef } from 'react';

/**
 * useKonamiCode — lytter etter ↑↑↓↓←→←→BA (FEATURES_V2 §3.2).
 *
 * Tastatursekvensen utløser «Natteekspedisjon»: en ti-sekunders
 * nattblådrakt over journalen. Ren lytter-sideffekt; konsumenten gir
 * med en callback som kalles når sekvensen er komplett. Sekvensen må
 * tastees innen 1,5 s mellom hvert trykk, ellers nullstilles den.
 * Sekvensen utløser «Natteekspedisjon»: en ti-sekunders nattblå drakt
 * over journalen.
 */

const SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
] as const;

export function useKonamiCode(onMatch: () => void): void {
  const callback = useRef(onMatch);
  callback.current = onMatch;

  useEffect(() => {
    let index = 0;
    let lastKeyTime = 0;

    const onKeyDown = (event: KeyboardEvent) => {
      const now = Date.now();
      if (now - lastKeyTime > 1500) index = 0;
      lastKeyTime = now;

      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (key === SEQUENCE[index]) {
        index += 1;
        if (index === SEQUENCE.length) {
          index = 0;
          callback.current();
        }
      } else {
        // Noen taster feil — men kanskje startet de på nytt med ↑.
        index = key === SEQUENCE[0] ? 1 : 0;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
}
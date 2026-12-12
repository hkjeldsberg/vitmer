'use client';

import { useTrail } from '@/lib/trail';

/**
 * TrailSticker — doodle-merket på journalen når alle tre sporene
 * (FEATURES_V2 §3.7) er funnet. Viser også hvor langt du er kommet ved å
 * telle opp fragmentene inntil da, så jakten føles synlig.
 */
export function TrailSticker() {
  const { collected, complete } = useTrail();

  if (!complete) {
    if (collected.length === 0) return null;
    return (
      <p
        className="mt-2 font-hand text-base text-ink-muted"
        title="Skjult spor i cel-batchene"
      >
        Skjult spor: {collected.length} av 3 fragmenter funnet …
      </p>
    );
  }

  return (
    <div
      className="trail-sticker"
      title="Du fant alle tre sporene i cel-batchene!"
    >
      <span aria-hidden="true">★</span> Sporløper
    </div>
  );
}
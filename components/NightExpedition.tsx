'use client';

/**
 * NightExpedition — «Natteekspedisjon» (FEATURES_V2 §3.2).
 *
 * Ti-sekunders nattblå drakt over journalen når Konami-koden tastes:
 * mørkeblå lag, to kometstreker og en håndskrevet hilsen. Kun pynt —
 * pointer-events:none, aria-hidden, og cometsene skjules under
 * prefers-reduced-motion (globals.css).
 */
export function NightExpedition({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div className="night-expedition" aria-hidden="true">
      <span className="night-expedition__comet night-expedition__comet--1" />
      <span className="night-expedition__comet night-expedition__comet--2" />
      <span className="night-expedition__comet night-expedition__comet--3" />
      <p className="night-expedition__note">Natteekspedisjon … lykkens hell!</p>
    </div>
  );
}
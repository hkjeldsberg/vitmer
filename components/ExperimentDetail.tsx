'use client';

import { useEffect, useRef, useState } from 'react';
import {
  CATEGORY_LABELS,
  MESS_LABELS,
  SUPERVISION_LABELS,
  formatAge,
  type Experiment,
} from '@/lib/types';
import Link from 'next/link';
import { CEL_SCENE_BY_SLUG } from '@/components/thumbnails/CelScenes';
import { useCompletedExperiments } from '@/hooks/useCompletedExperiments';
import { printWithTarget } from '@/lib/print';
import { recordTrailView } from '@/lib/trail';
import { ReactionPicker } from '@/components/ReactionPicker';

interface WakeLockSentinelLike {
  release: () => Promise<void>;
}

export default function ExperimentDetail({
  experiment,
  onClose,
}: {
  experiment: Experiment;
  onClose: () => void;
}) {
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [wakeOn, setWakeOn] = useState(false);
  const sentinel = useRef<WakeLockSentinelLike | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Fokushåndtering (§1.2): flytt fokuset til arket når det åpnes, og
  // tilbake til utløseren når det lukkes.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    return () => {
      previouslyFocused?.focus?.();
    };
  }, []);

  // Lukk med Escape og lås bakgrunnsscroll mens detaljvisningen er åpen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  // Screen Wake Lock (PRD §2.3) — slippes når visningen lukkes.
  async function toggleWake() {
    const nav = navigator as Navigator & {
      wakeLock?: { request: (type: 'screen') => Promise<WakeLockSentinelLike> };
    };
    if (!nav.wakeLock) {
      setWakeOn((v) => !v);
      return;
    }
    if (wakeOn && sentinel.current) {
      await sentinel.current.release().catch(() => undefined);
      sentinel.current = null;
      setWakeOn(false);
    } else {
      try {
        sentinel.current = await nav.wakeLock.request('screen');
        setWakeOn(true);
      } catch {
        setWakeOn(true);
      }
    }
  }

  useEffect(() => {
    return () => {
      sentinel.current?.release().catch(() => undefined);
    };
  }, []);

  // Skjult spor (§3.7): forsøk åpnet i minst to sekunder fanger opp
  // fragmentet av den hemmelige notaten.
  useEffect(() => {
    const timer = window.setTimeout(() => recordTrailView(experiment.slug), 2000);
    return () => window.clearTimeout(timer);
  }, [experiment.slug]);

  const toggleMaterial = (i: number) => {
    setChecked((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  const gathered = Object.values(checked).filter(Boolean).length;

  // Cel-scene i detaljarket (design/CEL_KIT.md) — samme registry som kortene.
  const Scene = CEL_SCENE_BY_SLUG[experiment.slug];
  // «Utførte forsøk» i localStorage (PRD fase 2, oppgave 2): merkeknapp i
  // arkbjølken og stempel på selve scenen når forsøket er utført.
  const { isCompleted, toggleCompleted } = useCompletedExperiments();
  const done = isCompleted(experiment.slug);

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={experiment.title}>
      <div className="sheet">
        <div className="sheet__bar">
          <label className="wake-toggle">
            <input type="checkbox" checked={wakeOn} onChange={toggleWake} />
            Hold skjermen våken
          </label>
          <div className="flex items-center gap-2">
            {/* «Hva syns du om forsøket?» (§4.5) — liten reaksjon per slug. */}
            <ReactionPicker slug={experiment.slug} title={experiment.title} />
            {/* Skriv ut forsøket som et ark med sjekkbokslista og
                forskningsnotat-linjere (§2.1). */}
            <button
              className="sheet__close"
              type="button"
              onClick={() => printWithTarget('sheet')}
              title="Skriv ut dette forsøket som et ark"
            >
              Skriv ut
            </button>
            {/* Merk forsøket som utført — stempler kortet og arket (globals.css .done-stamp). */}
            <Link
              href={`/forsok/${experiment.slug}`}
              className="sheet__close"
              style={{ textDecoration: 'none' }}
              title="Åpne den delbare siden for dette forsøket"
            >
              Delbar side ↗
            </Link>
            <button
              className="sheet__close"
              type="button"
              aria-pressed={done}
              onClick={() => toggleCompleted(experiment.slug)}
              style={
                done
                  ? {
                      borderColor: 'var(--accent)',
                      color: 'var(--accent)',
                      fontWeight: 700,
                    }
                  : undefined
              }
            >
              {done ? '✓ Utført' : 'Marker som utført'}
            </button>
            <button
              ref={closeButtonRef}
              className="sheet__close"
              type="button"
              onClick={onClose}
            >
              Lukk
            </button>
          </div>
        </div>

        <div className="sheet__inner">
          <h2 className="sheet__title">{experiment.title}</h2>
          <p className="sheet__summary">{experiment.summary}</p>

          {/* POC: animert visualisering av forsøket (design/CEL_KIT.md). */}
          {Scene && (
            <div className="sheet__anim relative" role="img" aria-label={experiment.title}>
              <Scene />
              {/* «Utført»-stempel på arket — same fjær-animasjon som på kortet. */}
              {done && (
                <span className="done-stamp pointer-events-none absolute right-3 top-3 flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-accent-terracotta/85 bg-card/85 text-accent-terracotta">
                  <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-accent-terracotta/70 font-hand text-[0.95rem] font-bold leading-none">
                    Utført!
                  </span>
                </span>
              )}
            </div>
          )}

          <div className="meta-grid">
            <div className="meta">
              <div className="meta__k">Alder</div>
              <div className="meta__v">{formatAge(experiment)}</div>
            </div>
            <div className="meta">
              <div className="meta__k">Forberedelse</div>
              <div className="meta__v">{experiment.prep_time_mins} min</div>
            </div>
            <div className="meta">
              <div className="meta__k">Gjennomføring</div>
              <div className="meta__v">{experiment.active_time_mins} min</div>
            </div>
            <div className="meta">
              <div className="meta__k">Sølenivå</div>
              <div className="meta__v">{MESS_LABELS[experiment.mess_level]}</div>
            </div>
            <div className="meta">
              <div className="meta__k">Voksenhjelp</div>
              <div className="meta__v">{SUPERVISION_LABELS[experiment.supervision]}</div>
            </div>
            <div className="meta">
              <div className="meta__k">Kategori</div>
              <div className="meta__v">{CATEGORY_LABELS[experiment.category]}</div>
            </div>
          </div>

          <h3 className="block-title">Utstyrsliste {gathered > 0 && `(${gathered} klare)`}</h3>
          <ul className="materials">
            {experiment.materials.map((m, i) => (
              <li key={`${m.item}-${i}`}>
                <label className={`material${checked[i] ? ' material--done' : ''}`}>
                  <input
                    type="checkbox"
                    checked={Boolean(checked[i])}
                    onChange={() => toggleMaterial(i)}
                  />
                  <span>
                    <span className="material__item">{m.item}</span>{' '}
                    <span className="material__amount">· {m.amount}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>

          <h3 className="block-title">Slik gjør dere det</h3>
          {experiment.steps.map((s) => (
            <div className="step" key={s.step}>
              <div className="step__num">{s.step}</div>
              <div>
                <p className="step__text">{s.text}</p>
                <div className="prompt">
                  <strong>Spør barnet</strong>
                  {s.kid_prompt}
                </div>
              </div>
            </div>
          ))}

          <h3 className="block-title">Hva skjer egentlig?</h3>
          <div className="science">
            <h4>Enkel forklaring (2–5 år)</h4>
            <p style={{ margin: 0 }}>{experiment.science_simple}</p>
          </div>
          <div className="science">
            <h4>Fordypning (6–10 år)</h4>
            <p style={{ margin: 0 }}>{experiment.science_advanced}</p>
          </div>

          {experiment.safety_note && (
            <>
              <h3 className="block-title">Sikkerhet &amp; rydding</h3>
              <div className="note">
                <strong>Sikkerhet:</strong> {experiment.safety_note}
              </div>
            </>
          )}

          {/* Linjert «Forskningsnotat» nederst på arket — vises kun i
              utskrift (§2.1), slik at barnet kan tegne/skrive resultsatater. */}
          <div className="print-note-area">
            <h3 className="block-title">Forskningsnotat</h3>
            <div className="print-note-area__lines" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

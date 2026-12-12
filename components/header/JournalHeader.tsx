'use client';

import { BinderClipSVG } from '@/components/icons/JournalChromeIcons';
import { ThemeToggle } from '@/components/header/ThemeToggle';

/**
 * JournalHeader — vitmer-ordmerke med stemplet merke, subtitle og
 * et lappende terracotta-merke øverst til høyre med binderskive
 * og «Overrask meg!»-knapp (design/DESIGN_PLAN.md §3, fase 3).
 */
export function JournalHeader({
  onRandomize,
  randomizeLabel,
}: {
  onRandomize: () => void;
  /** Sesongetikett (§3.6): «Overrask meg! (særs dag i dag)» på 17. mai m.m. */
  randomizeLabel?: string;
}) {
  return (
    <header className="relative flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
      {/* Venstre: ordmerke + stempeletikett + subtitle */}
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h1 className="font-serif text-5xl font-bold tracking-tight text-ink-primary sm:text-6xl">
            VitMer
          </h1>
          <span className="-rotate-2 rounded-full border-2 border-accent-terracotta px-4 py-1 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent-terracotta">
            VITENSKAP · VIT MER
          </span>
        </div>
        <p className="mt-3 max-w-xl font-sans text-base leading-relaxed text-ink-muted sm:text-lg">
          110 hjemmeforsøk for nysgjerrige barn fra 2 til 10 år — med ting du
          allerede har på kjøkkenet.
        </p>
      </div>

      {/* Høyre: lappet merke med binderskive + kveldsmodus-bryter */}
      <div className="relative mt-4 flex shrink-0 flex-col items-end gap-3 lg:mt-1">
        <ThemeToggle />
        <div className="relative rotate-2 rounded-md border-2 border-accent-terracotta bg-[#5C2E22] px-6 pb-6 pt-8 shadow-clip">
        <BinderClipSVG className="absolute -top-6 left-1/2 h-9 w-9 -translate-x-1/2" />
        <button
          type="button"
          onClick={onRandomize}
          className="rounded-full bg-accent-terracotta px-5 py-2.5 font-sans text-base font-bold text-page shadow-clip transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          {randomizeLabel ?? 'Overrask meg!'}
        </button>
        </div>
      </div>
    </header>
  );
}
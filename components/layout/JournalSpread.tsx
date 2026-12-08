import type { ReactNode } from 'react';

/**
 * JournalSpread — ytre kraftpapir-skrivebord som rammer et sentralt
 * arkivoppslag (design/DESIGN_PLAN.md §3, fase 3).
 *
 * Skrivebordet har teksturert kraft (bg-kraft-grain); oppslaget har
 * arkivpapirstøy og en bokrygg-folder i midten på lg-skjermer
 * (journal-center-crease).
 */
export function JournalSpread({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas bg-kraft-grain px-3 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl rounded-lg border border-ink-primary/10 bg-page bg-paper-grain journal-center-crease px-5 py-8 shadow-paper sm:px-8 lg:px-12 lg:py-10">
        {children}
      </div>
    </div>
  );
}
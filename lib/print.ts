/**
 * Skrive-ut-hjelper (FEATURES_V2 §2.1, §4.2).
 *
 * Printer enten «forsøkarket» (detaljarketet i modalen) eller
 * « forskningsloggen» (BadgeShelf/ResearchLog) ved å sette
 * data-print-target på <body> før window.print(). globals.css har
 * @media print-regler som viser riktig innhold og skjemmer resten.
 */

export type PrintTarget = 'sheet' | 'log';

export function printWithTarget(target: PrintTarget): void {
  if (typeof document === 'undefined') return;
  document.body.dataset.printTarget = target;

  const cleanup = () => {
    delete document.body.dataset.printTarget;
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);
  // Safari fyrer ikke afterprint pålitelig — rydd Likevel etterpå.
  window.setTimeout(cleanup, 4000);

  window.print();
}
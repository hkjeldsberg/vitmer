'use client';

import { useEffect, useState } from 'react';

/**
 * ReactionPicker — «Hva syns du om forsøket?» (FEATURES_V2 §4.5).
 *
 * Fire små reaksjonsknapper per forsøk, lagret lokalt per slug. Ren
 * glede for barna; ingen analyse, ingen backend. Lagres i
 * localStorage under 'vitmer-reaksjoner' som { slug: reaksjon }.
 */

const STORAGE_KEY = 'vitmer-reaksjoner';

const REACTIONS = [
  { emoji: '😄', label: 'Morsom' },
  { emoji: '😮', label: 'Overraskende' },
  { emoji: '🤔', label: 'Tenksom' },
  { emoji: '👏', label: 'Imponerende' },
] as const;

type ReactionEmoji = (typeof REACTIONS)[number]['emoji'];
type ReactionsMap = Record<string, ReactionEmoji>;

function readReactions(): ReactionsMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as ReactionsMap;
    }
  } catch {
    /* ødelagt eller utilgjengelig lagring — start på tomme */
  }
  return {};
}

export function ReactionPicker({ slug, title }: { slug: string; title: string }) {
  const [reaction, setReaction] = useState<ReactionEmoji | null>(null);

  // Les lagrede reaksjoner etter hydrering (unngår SSR-mismatch).
  useEffect(() => {
    const stored = readReactions()[slug];
    if (stored) setReaction(stored);
  }, [slug]);

  const pick = (emoji: ReactionEmoji) => {
    const next = reaction === emoji ? null : emoji;
    setReaction(next);
    try {
      const all = readReactions();
      if (next) all[slug] = next;
      else delete all[slug];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch {
      /* privat modus — reaksjonen gjelder bare for denne økten */
    }
  };

  return (
    <div
      className="flex items-center gap-1"
      role="group"
      aria-label={`Hva syns du om «${title}»?`}
    >
      {REACTIONS.map(({ emoji, label }) => (
        <button
          key={emoji}
          type="button"
          onClick={() => pick(emoji)}
          aria-pressed={reaction === emoji}
          title={label}
          className="reaction-btn"
          style={
            reaction === emoji
              ? { borderColor: 'var(--accent)', transform: 'scale(1.12)' }
              : undefined
          }
        >
          <span aria-hidden="true">{emoji}</span>
          <span className="sr-only">{label}</span>
        </button>
      ))}
    </div>
  );
}
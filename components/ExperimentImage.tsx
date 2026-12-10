import Image from 'next/image';
import type { Experiment } from '@/lib/types';

/* Solid beigefarge som blur-placeholder inntil originalbildet er lastet —
  Supabase Storage har ingen innebygd thumb/blur, så vi gir next/image en
   minimal data-URI i riktig fargeton (VARA-advarsel: unngå blanke flater). */
const BLUR_DATA_URL =
  'data:image/svg+xml;base64,' +
  Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 6">' +
      '<rect width="8" height="6" fill="#f0e9db"/></svg>'
  ).toString('base64');

/**
 * Fotrosert forsøksbilde via next/image (AVIF/WebP automatisk via
   next.config, responsiv srcset og blur-placeholder). Returnerer `null`
   når experimentet ennå ikke har image_url — da vises cel-scene/emoji
   som i dag, og ingenting krasjer.
 *
 * kilden må ligge i `vitmer-media`-bøtten (public) — hostnavnet er
   tillatt via images.remotePatterns i next.config.
 */
export function ExperimentImage({
  experiment,
  sizes,
  priority = false,
  className = '',
}: {
  experiment: Experiment;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (!experiment.image_url) return null;
  return (
    <Image
      src={experiment.image_url}
      alt={experiment.title}
      fill
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      blurDataURL={BLUR_DATA_URL}
      className={`object-cover ${className}`}
    />
  );
}
/**
 * VitMer — Supabase-klient (PRD §3.1).
 *
 * Klienten pekes mot det dedikerte `vitmer`-schemaet, slik at all spørring
 * treffer `vitmer.experiments` direkte.
 *
 * Miljøvariablene er valgfrie i POC-fasen: uten dem faller appen tilbake til
 * de lokale POC-dataene i `lib/experiments.ts` (se `lib/data.ts`).
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

function createVitmerClient() {
  return createClient(supabaseUrl as string, supabaseAnonKey as string, {
    db: { schema: 'vitmer' },
    auth: { persistSession: false },
  });
}

type VitmerClient = ReturnType<typeof createVitmerClient>;

let client: VitmerClient | null = null;

/**
 * Returnerer en Supabase-klient konfigurert for `vitmer`-schemaet,
 * eller `null` når miljøvariablene mangler.
 */
export function getSupabaseClient(): VitmerClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) {
    client = createVitmerClient();
  }
  return client;
}

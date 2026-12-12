/**
 * VitMer — datalag.
 *
 * Henter publiserte forsøk fra `vitmer.experiments` når Supabase er
 * konfigurert (PRD §3.1). Ellers brukes de lokale POC-dataene, slik at
 * appen kan kjøres og bygges uten backend under POC-fasen.
 */

import { POC_EXPERIMENTS, SECRET_EXPERIMENT } from './experiments';
import { getSupabaseClient } from './supabase';
import type { Experiment } from './types';

export async function fetchExperiments(): Promise<Experiment[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return POC_EXPERIMENTS;
  }

  const { data, error } = await supabase
    .from('experiments')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: true });

  if (error || !data) {
    console.warn('VitMer: kunne ikke hente fra Supabase, bruker lokale POC-data.', error?.message);
    return POC_EXPERIMENTS;
  }

  return data as Experiment[];
}

/**
 * Hent ett publisert forsøk på slug — brukt av /forsok/[slug]-ruten og
 * generateMetadata. Faliser tilbake til lokale POC-data på samme måte
 * som fetchExperiments når Supabase ikke er konfigurert eller feiler.
 */
export async function fetchExperimentBySlug(slug: string): Promise<Experiment | null> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from('experiments')
      .select('*')
      .eq('slug', slug)
      .eq('is_published', true)
      .maybeSingle();

    if (!error && data) {
      return data as Experiment;
    }
    if (error) {
      console.warn('VitMer: kunne ikke hente forsøk fra Supabase, bruker lokale POC-data.', error.message);
    }
  }
  const local =
    POC_EXPERIMENTS.find((e) => e.slug === slug) ??
    // Det hemmelige forsøket (§3.1) har sin egen delbare side selv om
    // det ikke står i POC-listen.
    (slug === SECRET_EXPERIMENT.slug ? SECRET_EXPERIMENT : null);
  return local;
}

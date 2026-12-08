import { fetchExperiments } from '@/lib/data';
import JournalHome from '@/components/JournalHome';

/**
 * Innholdet hentes fra `vitmer.experiments` når Supabase er konfigurert,
 * ellers fra de lokale POC-dataene (lib/data.ts). ISR gjør at
 * nye/endrede forsøk i databasen slår gjennom uten nytt bygg (PRD §3.1).
 */
export const revalidate = 60;

export default async function HomePage() {
  const experiments = await fetchExperiments();
  return <JournalHome experiments={experiments} />;
}
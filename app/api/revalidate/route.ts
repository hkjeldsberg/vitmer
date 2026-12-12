import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

/**
 * Tag-/path-revalidering (FEATURES_V2 §1.4).
 *
 * `POST /api/revalidate?secret=…` tvinger fram fersk katalog med en gang
 * et forsøk publiseres eller endres i Supabase, i stedet for å vente på
 * ISR-timeren. Supabase-js-spørringene kan ikke bære `next: { tags }`, så
 * vi revaliderer hele treet (`'layout'`) — dét fanger både forsiden og
 * alle /forsok/[slug]-sidene.
 *
 * Hemmeligheten ligger i REVALIDATE_SECRET (env); uten den eller med
 * feil hemmelighet svaret 401. Kalles for eksempel fra Supabase-database
 * webhooks eller fra en administrasjonsknapp i admin-verktøy.
 */
export async function POST(request: Request) {
  const url = new URL(request.url);
  const secret = url.searchParams.get('secret');
  const expected = process.env.REVALIDATE_SECRET;

  if (!expected || secret !== expected) {
    return NextResponse.json(
      { ok: false, error: 'Uautorisert' },
      { status: 401 },
    );
  }

  revalidatePath('/', 'layout');
  return NextResponse.json({ ok: true, revalidated: true });
}
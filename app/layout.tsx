import type { Metadata, Viewport } from 'next';
import { Fraunces, Plus_Jakarta_Sans, Caveat } from 'next/font/google';
import { PwaRegister } from '@/components/PwaRegister';
import './globals.css';

/* Fraunces — serif til overskrifter og vitmer-ordmerke (DESIGN_PLAN §3, fase 1). */
const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

/* Plus Jakarta Sans — brødtekst, filteretiketter og metadata. */
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

/* Caveat — håndskrift til masking-tape-merker og notatbokkommentarer. */
const caveat = Caveat({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700'],
  variable: '--font-hand',
  display: 'swap',
});

export const metadata: Metadata = {
  /* Grunndomeneset for relative metadata-URL-er (canonical osv.). Settes i
     produksjon via NEXT_PUBLIC_SITE_URL; localhost som trygt lokalfallback. */
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'http://localhost:3000'
  ),
  title: 'VitMer — Hjemmeforsøk for nysgjerrige barn',
  description:
    'VitMer er en norsk katalog med enkle, sanselige hjemmeforsøk for barn fra 2 til 10 år — laget av ting du allerede har på kjøkkenet.',
  openGraph: {
    title: 'VitMer — Hjemmeforsøk for nysgjerrige barn',
    description:
      'Katalog med sanselige hjemmeforsøk for barn 2–10 år, fra ting du allerede har på kjøkkenet.',
    locale: 'nb_NO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VitMer — Hjemmeforsøk for nysgjerrige barn',
    description:
      'Katalog med sanselige hjemmeforsøk for barn 2–10 år, fra ting du allerede har på kjøkkenet.',
  },
};

export const viewport: Viewport = {
  themeColor: '#f6f1e7',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="nb"
      className={`${fraunces.variable} ${jakarta.variable} ${caveat.variable}`}
    >
      <head>
        {/* Tema (lys/mørk/sketch): sett data-theme før første paint så siden
            ikke blender i galt tema. Nøklene må matche ThemeToggle.tsx. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('vitmer-kveldsmodus');if(t==='dark'||t==='sketch')document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body>
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}
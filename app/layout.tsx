import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { LenisProvider } from '@/lib/lenis-provider';
import { SITE_NAME, SITE_URL } from '@/lib/seo';
import { getAllTimeVolumeUsd } from '@/lib/dune';
import { ALL_TIME_VOLUME_LABEL, formatVolume } from '@/lib/formatVolume';

// Public script URL from Osano (Consentimiento de cookies > configuration > Obtener código). Empty = no banner.
const OSANO_SCRIPT_URL = process.env.NEXT_PUBLIC_OSANO_SCRIPT_URL;

// In Permissive/Strict mode Osano inserts its banner as the FIRST child of <body> before React hydrates,
// which React rejects (error #418) and re-renders the whole page on the client. A node at the END of <body>
// is ignored by hydration, so keep Osano's container there.
const OSANO_MOVE_TO_END = `(function(){
  var mo=new MutationObserver(check);
  function fix(){var w=document.body.querySelector(':scope>.osano-cm-window');if(w&&w.nextElementSibling)document.body.appendChild(w);}
  function check(){if(document.body){mo.disconnect();mo.observe(document.body,{childList:true});fix();}}
  if(document.body)check();else mo.observe(document,{childList:true,subtree:true});
})();`;

// FK Grotesk Mono
const fkGroteskMono = localFont({
  src: [
    {
      path: '../public/fonts/fkgroteskmono/woff2/FKGroteskMono-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/fkgroteskmono/woff2/FKGroteskMono-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/fkgroteskmono/woff2/FKGroteskMono-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-grotesk-mono',
});

// FK Grotesk - Loaded from local files
const fkGrotesk = localFont({
  src: [
    {
      path: '../public/fonts/fkgrotesk/FKGrotesk-Thin.otf',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../public/fonts/fkgrotesk/FKGrotesk-Light.otf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../public/fonts/fkgrotesk/FKGrotesk-Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/fkgrotesk/FKGrotesk-Medium.otf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/fkgrotesk/FKGrotesk-Bold.otf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../public/fonts/fkgrotesk/FKGrotesk-Black.otf',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-grotesk',
});

export async function generateMetadata(): Promise<Metadata> {
  const volumeUsd = await getAllTimeVolumeUsd();
  const volumeLabel = volumeUsd != null ? formatVolume(volumeUsd) : ALL_TIME_VOLUME_LABEL;

  return {
    metadataBase: new URL(SITE_URL),
    title: 'NEAR Intents - The Universal Liquidity Protocol',
    description:
      'NEAR Intents powers one-click cross-chain swaps, unified liquidity, and universal execution for onchain markets.',
    openGraph: {
      title: 'NEAR Intents - The Universal Liquidity Protocol',
      description: `Cross-chain swaps simplified. ${volumeLabel} all-time volume across 38+ chains.`,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_US',
      images: [{ url: '/og.png', width: 973, height: 661, alt: SITE_NAME }],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'NEAR Intents',
      description: 'The universal liquidity protocol',
      images: ['/og.png'],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Osano cookie consent. Must be the first script, synchronous (no async/defer), so it can hold back others until consent. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts -- Osano requires a blocking script */}
        {OSANO_SCRIPT_URL && <script src={OSANO_SCRIPT_URL} />}
        {OSANO_SCRIPT_URL && <script dangerouslySetInnerHTML={{ __html: OSANO_MOVE_TO_END }} />}
      </head>
      <body className={`${fkGrotesk.variable} ${fkGroteskMono.variable} ${fkGrotesk.className} antialiased`} suppressHydrationWarning>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}

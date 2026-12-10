import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { LenisProvider } from '@/lib/lenis-provider';
import { SITE_NAME, SITE_URL } from '@/lib/seo';
import { ANNOUNCEMENT_INIT_SCRIPT } from '@/lib/announcement';
import { getAllTimeVolumeUsd } from '@/lib/dune';
import { ALL_TIME_VOLUME_LABEL, formatVolume } from '@/lib/formatVolume';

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
        <script dangerouslySetInnerHTML={{ __html: ANNOUNCEMENT_INIT_SCRIPT }} />
      </head>
      <body className={`${fkGrotesk.variable} ${fkGroteskMono.variable} ${fkGrotesk.className} antialiased`} suppressHydrationWarning>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}

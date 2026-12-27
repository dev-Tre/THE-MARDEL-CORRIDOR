import type { Metadata, Viewport } from 'next';
import { Fraunces, JetBrains_Mono, Schibsted_Grotesk, Tiny5 } from 'next/font/google';
import type { ReactNode } from 'react';
import { corridor } from '@/content/corridor';
import { INTRO_SCRIPT } from '@/lib/intro-script';
import './globals.css';

const schibsted = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted-grotesk' });
const fraunces = Fraunces({ subsets: ['latin'], style: 'italic', axes: ['SOFT'], variable: '--font-fraunces' });
const tiny5 = Tiny5({ subsets: ['latin'], weight: '400', variable: '--font-tiny5' });
// Only the Web Developer door's search bar uses this one on the wall.
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: '700', variable: '--font-jetbrains-mono', preload: false });

export const metadata: Metadata = {
  title: { default: corridor.title, template: `%s · ${corridor.title}` },
  description: corridor.description,
};

export const viewport: Viewport = { themeColor: '#efece6', viewportFit: 'cover' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${schibsted.variable} ${fraunces.variable} ${tiny5.variable} ${jetbrains.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} /></head>
      <body>{children}</body>
    </html>
  );
}

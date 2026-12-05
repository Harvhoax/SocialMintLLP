import { assetUrl } from '@/data/media';
import type { Metadata, Viewport } from 'next';
import type { CSSProperties } from 'react';
import {siteTheme, themeVariables} from '@/data/theme';
import {isPreview, site} from '@/data/site';
import SiteAnalytics from '@/components/SiteAnalytics';
import SiteClarity from '@/components/SiteClarity';
import {pageMetadata} from '@/lib/seo';
import '@/styles/globals.css';
import '@/styles/palette.css';
import '@/styles/scroll-layout.css';
import '@/styles/text-effects.css';
import '@/styles/discovery.css';
// Dark browser chrome on phones, matching the logo background.
export const viewport: Viewport = {themeColor: siteTheme.background, colorScheme: 'dark'};
export const metadata: Metadata = {
  ...pageMetadata(site.title, site.description, '/'),
  metadataBase: new URL(site.url),
  applicationName: site.name,
  category: 'Social media and video production',
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined, other: process.env.BING_SITE_VERIFICATION ? {'msvalidate.01': process.env.BING_SITE_VERIFICATION} : undefined },
  icons: {
    icon: [
      {url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon'},
      {url: '/favicon-48.png', sizes: '48x48', type: 'image/png'},
      {url: '/favicon-192.png', sizes: '192x192', type: 'image/png'},
    ],
    shortcut: '/favicon.ico',
    apple: {url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png'},
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-palette={siteTheme.id} style={themeVariables as CSSProperties}><head><link rel="stylesheet" href={assetUrl('/fonts/fonts.css')} /><link rel="preload" href={assetUrl('/fonts/font-0.woff2')} as="font" type="font/woff2" crossOrigin="anonymous" /></head><body><noscript><style>{'.loader,.progress,.gradient-carousel,.carousel-toolbar,.circular-stage,.circular-controls{display:none!important}.cinema{height:100svh}.cinema-sticky{position:relative}.cinema-second{display:none}.cinema-opening{visibility:visible!important;opacity:1!important}'}</style></noscript>{children}{!isPreview && process.env.NODE_ENV === 'production' ? <SiteAnalytics/> : null}<SiteClarity production={!isPreview && process.env.NODE_ENV === 'production'}/></body></html>;
}



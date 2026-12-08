import type { Metadata } from "next";
import "./globals.css";
import { siteUrl } from '../lib/site-url';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {canonical:'/'},
  title: { default: 'BENWAH INC | Trucking Company Services', template: '%s | BENWAH INC' },
  description: 'BENWAH INC — USDOT 3204064, MC-1004973. Jacksonville, Florida trucking company services and private business inquiries.',
  openGraph: { title: 'BENWAH INC | Jacksonville, Florida', description: 'BENWAH INC — USDOT 3204064 and MC-1004973. Contact our team through a private inquiry.', type: 'website' },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: 'BENWAH INC',
  legalName: 'BENWAH INC',
  url: siteUrl,
  logo: `${siteUrl}/favicon.svg`,
  description: 'BENWAH INC is a Jacksonville, Florida trucking company with USDOT 3204064 and MC-1004973.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '9838 OLD BAYMEADOWS RD #107',
    addressLocality: 'Jacksonville',
    addressRegion: 'FL',
    postalCode: '32256',
    addressCountry: 'US',
  },
  identifier: [
    { '@type': 'PropertyValue', name: 'USDOT', value: '3204064' },
    { '@type': 'PropertyValue', name: 'MC', value: '1004973' },
  ],
  areaServed: { '@type': 'Country', name: 'United States' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(organizationJsonLd)}} />
        {children}
      </body>
    </html>
  );
}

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

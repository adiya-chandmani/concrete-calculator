import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
const siteName = "Concrete Calculator";
const siteDescription =
  "Free concrete calculator for slabs, footings, columns, and stairs. Estimate cubic yards, cubic meters, and the number of ready-mix bags in seconds.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Free Concrete Volume Estimator`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "concrete calculator",
    "concrete volume calculator",
    "cubic yard calculator",
    "slab concrete calculator",
    "footing concrete calculator",
    "ready mix calculator",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteName} | Free Concrete Volume Estimator`,
    description: siteDescription,
    url: siteUrl,
    siteName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Free Concrete Volume Estimator`,
    description: siteDescription,
  },
  category: "construction",
};

const navLinks = [
  { href: "/", label: "Calculator" },
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <div className="site-shell">
          <header className="site-header">
            <div className="container header-inner">
              <Link href="/" className="brand">
                <span className="brand-badge">CC</span>
                <span>
                  <strong>Concrete Calculator</strong>
                  <small>Fast concrete estimates</small>
                </span>
              </Link>
              <nav className="main-nav" aria-label="Main navigation">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </header>
          <main className="site-main">{children}</main>
          <footer className="site-footer">
            <div className="container footer-inner">
              <p>© {new Date().getFullYear()} Concrete Calculator. Estimate before you pour.</p>
              <div className="footer-links">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

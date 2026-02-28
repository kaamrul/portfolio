import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import { data } from "@/lib/data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || site.url.replace(/\/$/, "");

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#070A12" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

const seo = data.seo;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: `%s — ${seo.siteName}` },
  description: seo.description,
  applicationName: seo.siteName,
  authors: [{ name: seo.siteName }],
  creator: seo.siteName,
  publisher: seo.siteName,
  category: "technology",
  keywords: data.keywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: seo.siteUrl,
    title: seo.title,
    description: seo.description,
    siteName: seo.siteName,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Md. Kamrul Hasan",
              url: seo.siteUrl,
              image: `${seo.siteUrl}${seo.avatar}`,
              jobTitle: "Laravel & Full-Stack Software Engineer",
              description: seo.description,
              address: {
                "@type": "PostalAddress",
                addressLocality: data.geo.base,
                addressCountry: data.geo.country,
              },
              knowsAbout: [
                ...new Set([
                  ...data.keywords,
                  ...data.services,
                  ...Object.values(data.skills).flat(),
                ]),
              ],
              sameAs: [
                // এগুলো তোমার site.ts থেকে auto নিতে চাইলে নিতে পারি
                // site.github, site.linkedin, etc
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
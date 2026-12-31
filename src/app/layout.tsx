import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Noto_Serif_Bengali, Noto_Sans_Bengali, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const notoSerifBn = Noto_Serif_Bengali({
  variable: "--font-serif-bn",
  subsets: ["bengali"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const notoSansBn = Noto_Sans_Bengali({
  variable: "--font-sans-bn",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// When deployed on Vercel, window.location.origin is used for share URLs (see page.tsx).
// For OG meta tags (server-side), use NEXT_PUBLIC_SITE_URL or default to Vercel pattern.
// After deploying, set NEXT_PUBLIC_SITE_URL env var in Vercel project settings.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pesticideact2018.vercel.app";
// OG image: absolute URL on the public production domain (the team-scoped *.vercel.app alias sits behind
// Vercel Authentication, which social crawlers cannot pass). The ?v= cache-buster makes crawlers fetch the
// current artwork instead of a previously cached copy — bump it whenever og-image.png changes.
const OG_IMAGE_VERSION = "3";
const OG_IMAGE_URL = process.env.NEXT_PUBLIC_OG_IMAGE_URL || `${SITE_URL}/og-image.png?v=${OG_IMAGE_VERSION}`;
const SITE_TITLE = "বালাইনাশক আইন, ২০১৮ — স্বাধীন ফিল্ড গাইড ও শেখার কেন্দ্র";
const SITE_DESC =
  "ডিলার, কৃষক, সম্প্রসারণকর্মী ও শিক্ষার্থীদের জন্য স্বাধীন শিক্ষামূলক ফিল্ড গাইড—আইন, লেবেল যাচাই, নিরাপদ ব্যবহার, ১০টি শেখার বিষয় এবং হাতে-কলমে ডিলার-শপ সিমুলেটর।";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s · বালাইনাশক আইন, ২০১৮",
  },
  description: SITE_DESC,
  keywords: [
    "Pesticide Act 2018",
    "Bangladesh",
    "Bengali",
    "Retailer Guide",
    "Offline AI",
    "PWA",
    "বালাইনাশক আইন",
    "খুচরা বিক্রেতা",
  ],
  authors: [{ name: "Abu Md. Moniruzjaman", url: "https://moniruzjaman.github.io/portfolio/" }],
  creator: "Abu Md. Moniruzjaman",
  publisher: "Abu Md. Moniruzjaman",
  applicationName: "বালাইনাশক আইন, ২০১৮",
  category: "education",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon-32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png?v=3", sizes: "16x16", type: "image/png" },
      { url: "/icon-192.png?v=3", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png?v=3", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon-32.png?v=3"],
  },
  appleWebApp: {
    capable: true,
    title: "বালাইনাশক আইন",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    url: SITE_URL,
    siteName: "বালাইনাশক আইন, ২০১৮",
    title: SITE_TITLE,
    description: SITE_DESC,
    images: [
      {
        url: OG_IMAGE_URL,
        secureUrl: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "বালাইনাশক আইন, ২০১৮ — স্বাধীন ফিল্ড গাইড ও শেখার কেন্দ্র",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESC,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "বালাইনাশক আইন, ২০১৮ — সমন্বিত ফিল্ড গাইড",
      },
    ],
    site: "@moniruzjaman",
    creator: "@moniruzjaman",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  other: {
    "msapplication-TileColor": "#006a4e",
    "theme-color": "#006a4e",
  },
};

export const viewport: Viewport = {
  themeColor: "#006a4e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="author" href="https://moniruzjaman.github.io/portfolio/" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="বালাইনাশক আইন" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="application-name" content="বালাইনাশক আইন" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body
        className={`${notoSerifBn.variable} ${notoSansBn.variable} ${inter.variable} antialiased bg-background text-foreground`}
        style={{ fontFamily: "var(--font-sans-bn), var(--font-inter), sans-serif" }}
      >
        {children}
        <Analytics />
        <Toaster />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                // Existing installed users: reload once when a new worker takes control,
                // so the updated Home announcement and learning route appear immediately.
                if (navigator.serviceWorker.controller) {
                  navigator.serviceWorker.addEventListener('controllerchange', function() {
                    window.location.reload();
                  }, { once: true });
                }
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').then(function(reg) {
                    reg.update().catch(function() {});
                    console.log('[PWA] SW registered:', reg.scope);
                  }).catch(function(err) {
                    console.warn('[PWA] SW registration failed:', err);
                  });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}

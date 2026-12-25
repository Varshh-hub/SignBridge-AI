import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import SmoothScroll from "@/components/smooth-scroll";
import ScrollProgressBar from "@/components/scroll-progress-bar";
import CustomCursor from "@/components/custom-cursor";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Varsha A — AI/ML Engineer & Data Scientist",
  description:
    "Portfolio of Varsha A, an aspiring Data Scientist and AI/ML developer building meaningful intelligence from data.",
  authors: [{ name: "Varsha A" }],
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "android-chrome-192x192",
        url: "/android-chrome-192x192.png",
      },
      {
        rel: "android-chrome-512x512",
        url: "/android-chrome-512x512.png",
      },
    ],
  },
  openGraph: {
    title: "Varsha A — AI/ML Engineer & Data Scientist",
    description:
      "Aspiring Data Scientist building practical solutions with data, machine learning, and generative AI.",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Varsha A — AI/ML Engineer & Data Scientist Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Varsha A — AI/ML Engineer & Data Scientist",
    description:
      "Aspiring Data Scientist building practical solutions with data, machine learning, and generative AI.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme') || localStorage.getItem('portfolio-theme');
                  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'dark' || (!saved && prefersDark)) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.style.colorScheme = 'light';
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased">
        <CustomCursor />
        <ScrollProgressBar />
        <SmoothScroll>{children}</SmoothScroll>
        {process.env.NODE_ENV === "production" && <Analytics />}
        {/* Botpress Webchat */}
        <Script
          src="https://cdn.botpress.cloud/webchat/v3.7/inject.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://files.bpcontent.cloud/2026/11/07/10/20261107101227-MGDCQ45Z.js"
          strategy="afterInteractive"
        />
        <Script id="botpress-theme-sync" strategy="afterInteractive">
          {`
            (function() {
              function getPreferredTheme() {
                const root = document.documentElement;
                return root.classList.contains('dark') ? 'dark' : 'light';
              }

              function applyTheme(mode) {
                if (!window.botpress || !window.botpress.config) return;
                window.botpress.config({ configuration: { themeMode: mode } });
              }

              function syncTheme() {
                applyTheme(getPreferredTheme());
              }

              if (window.botpress && window.botpress.on) {
                window.botpress.on('webchat:initialized', syncTheme);
              }

              const observer = new MutationObserver(() => syncTheme());
              observer.observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['class']
              });

              if (window.matchMedia) {
                const mq = window.matchMedia('(prefers-color-scheme: dark)');
                mq.addEventListener('change', () => syncTheme());
              }

              window.addEventListener('load', () => setTimeout(syncTheme, 0));

              // Ensure initial sync once Botpress is ready
              var attempts = 0;
              var poll = setInterval(function() {
                attempts++;
                if (window.botpress && window.botpress.config) {
                  syncTheme();
                  clearInterval(poll);
                } else if (attempts > 30) {
                  clearInterval(poll);
                }
              }, 400);
            })();
          `}
        </Script>
      </body>
    </html>
  );
}

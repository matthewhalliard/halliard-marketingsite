import Head from "next/head";
import { ReactNode } from "react";
import SiteHeader from "./SiteHeader";
import Footer from "./Footer";
import Script from "next/script";

interface Props {
  title?: string;
  description?: string;
  children: ReactNode;
  hideNavbar?: boolean;
  /** If true, skips the centered container and lets content span the full viewport width */
  fullWidth?: boolean;
}

export default function Layout({ title = "Halliard | Ultrafast Media Planning Tool", description = "Halliard plans, buys and measures media for agencies and in-house teams: a plan from your brief with reach and frequency modelled, free to start.", children, hideNavbar = false, fullWidth = false }: Props) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        {/* The link preview every page shares. Video where the app plays it
            (iMessage, Slack, Discord, X), the still elsewhere (LinkedIn, email).
            Absolute URLs: crawlers ignore relative ones. A page that wants its
            own preview sets the same tags with the same keys. */}
        <meta key="og:video" property="og:video" content="https://www.halliardmedia.com/og/homepage.mp4" />
        <meta key="og:video:secure_url" property="og:video:secure_url" content="https://www.halliardmedia.com/og/homepage.mp4" />
        <meta key="og:video:type" property="og:video:type" content="video/mp4" />
        <meta key="og:video:width" property="og:video:width" content="1200" />
        <meta key="og:video:height" property="og:video:height" content="630" />
        <meta key="og:image" property="og:image" content="https://www.halliardmedia.com/og/homepage-poster.jpg" />
        <meta key="og:image:width" property="og:image:width" content="1200" />
        <meta key="og:image:height" property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://www.halliardmedia.com/og/homepage-poster.jpg" />
      </Head>
      {/* Analytics & Support Scripts */}
      {/* Google Tag (gtag.js) */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=AW-672346912"
        strategy="lazyOnload"
      />
      <Script id="gtag-init" strategy="lazyOnload">
        {`window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'AW-672346912');`}
      </Script>

      {/* Intercom, Apollo and Clearbit tags were removed on Nov 30, 2026: each
          failed on every page view (Intercom 403, Apollo's pixel 400, Clearbit
          404) while adding about 220 KB of script, and the slower pages cost
          the Google ads' landing-page rating. Support chat is PostHog's widget
          (_document.tsx). */}

      {!hideNavbar && <SiteHeader />}
      <main className={fullWidth ? "w-full" : "mx-auto max-w-7xl px-4"}>{children}</main>
      <Footer />
    </>
  );
} 
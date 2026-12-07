import Head from "next/head";
import { useRouter } from "next/router";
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

const SITE_URL = "https://www.halliardmedia.com";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Halliard",
      alternateName: "Halliard Media",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/halliard-logo.png`,
      description:
        "Halliard plans, buys and measures media for agencies and in-house teams: a media plan from a brief with reach and frequency modelled.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Halliard",
      alternateName: "Halliard Media",
      url: `${SITE_URL}/`,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function Layout({ title = "Halliard | Ultrafast Media Planning Tool", description = "Halliard plans, buys and measures media for agencies and in-house teams: a plan from your brief with reach and frequency modelled, free to start.", children, hideNavbar = false, fullWidth = false }: Props) {
  const { asPath } = useRouter();
  // Default canonical: the page's own path with any query string or hash
  // removed, so ad and referral URLs (?utm_source=...) fold into one page in
  // Google. A page that sets its own canonical uses the same key and wins.
  const path = asPath.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  const canonical = `${SITE_URL}${path}`;
  return (
    <>
      <Head>
        <title>{title}</title>
        <link key="canonical" rel="canonical" href={canonical} />
        {/* Who Halliard is, so Google can tell this site apart from other
            companies named Halliard and show "Halliard" as the site name. */}
        <script
          key="ld-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
        />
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
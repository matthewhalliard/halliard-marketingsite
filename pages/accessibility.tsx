import Head from 'next/head'
import Link from 'next/link'
import { Accessibility } from 'lucide-react'
import { Container } from '../components/mmm/Container'
import { HeroBackdrop, LandingHeader, SIGN_UP_URL } from '../components/landing/kit'

const UPDATED = 'December 8, 2026'
const CONTACT_EMAIL = 'support@halliardmedia.com'

function Hero() {
  return (
    <section className="relative">
      <HeroBackdrop />
      <Container className="relative pt-32 pb-12 text-center lg:pt-40">
        <div className="mx-auto max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-tint px-4 py-1.5 text-sm font-medium text-primary mb-6">
            <Accessibility className="h-4 w-4" aria-hidden />
            Accessibility
          </p>
          <h1 className="font-display text-5xl font-medium tracking-tight text-slate-900 sm:text-6xl">
            Accessibility at Halliard
          </h1>
          <p className="mt-4 text-sm text-slate-600">Updated {UPDATED}</p>
        </div>
      </Container>
    </section>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-medium text-slate-900 mb-3">{title}</h2>
      <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">{children}</div>
    </section>
  )
}

function Body() {
  return (
    <section className="pb-20 sm:pb-28">
      <Container className="">
        <div className="mx-auto max-w-3xl rounded-2xl border border-tint bg-white p-6 shadow-lg shadow-primary/5 sm:p-12">
          <p className="text-slate-700 leading-relaxed">
            Halliard should work for everyone who plans media with it, including people who use a keyboard instead of a mouse, a screen reader, magnification, or captions. This page says what we aim for, how we check it, and where we fall short today.
          </p>

          <Section title="Our standard">
            <p>
              We build the Halliard web app (<a href="https://client.halliardmedia.com" className="text-primary underline">client.halliardmedia.com</a>) to meet the <a href="https://www.w3.org/TR/WCAG21/" className="text-primary underline">Web Content Accessibility Guidelines (WCAG) 2.1</a>, Levels A and AA. Where we don&rsquo;t meet a criterion yet, we say so below and in our Accessibility Conformance Report.
            </p>
          </Section>

          <Section title="How we test">
            <ul className="list-disc pl-6 mt-3 space-y-2">
              <li><strong>On every code change</strong>, an accessibility linter and automated axe-core checks run on the screens people use most, with their panels and dialogs open. A change that breaks them fails our automated checks.</li>
              <li><strong>In a real browser</strong>, we scan the app with real data for every WCAG 2.1 A and AA rule, including colour contrast as rendered, and check it with a keyboard alone, at 320 pixels wide, at 200% zoom, and with increased text spacing. The most recent pass was on {UPDATED}.</li>
              <li><strong>With screen readers.</strong> We are testing with VoiceOver (macOS) and NVDA (Windows) in December 2026 and January 2027, and will update this page and our report with the results.</li>
            </ul>
          </Section>

          <Section title="Known limitations">
            <p>As of {UPDATED}:</p>
            <ul className="list-disc pl-6 mt-3 space-y-2">
              <li>Screen-reader testing is not finished, so some screens may not read as well as they should. Planned by January 8, 2027.</li>
              <li>The media plan table has no accessible name yet, and its column headings can be cut off when text spacing is increased. Planned by December 18, 2026.</li>
              <li>Audio and video ads you upload can carry captions and a transcript, but only if you add them. An audio-description track can&rsquo;t be attached.</li>
              <li>Not every form ties its error message to the field yet. Planned by January 8, 2027.</li>
              <li>Sign-in and sign-up are provided by our authentication partner, Clerk. They are part of our screen-reader testing, and we are requesting Clerk&rsquo;s own accessibility report.</li>
            </ul>
          </Section>

          <Section title="Accessibility Conformance Report">
            <p>
              Our Accessibility Conformance Report (VPAT&reg; 2.5, WCAG 2.1 edition) lists every Level A and AA criterion with how we meet it. Email <a href={`mailto:${CONTACT_EMAIL}?subject=Accessibility%20Conformance%20Report`} className="text-primary underline">{CONTACT_EMAIL}</a> and we&rsquo;ll send it.
            </p>
          </Section>

          <Section title="Tell us about a problem">
            <p>
              If something in Halliard is hard or impossible to use with your setup, email <a href={`mailto:${CONTACT_EMAIL}?subject=Accessibility`} className="text-primary underline">{CONTACT_EMAIL}</a> with &ldquo;Accessibility&rdquo; in the subject. Tell us what you were trying to do, what happened, and the browser and any assistive technology you use. We&rsquo;ll help you get the task done in the meantime and tell you when it&rsquo;s fixed.
            </p>
          </Section>

          <p className="mt-12 text-sm text-slate-600">
            See also our <Link href="/privacy" className="text-primary underline">Privacy Policy</Link> and <Link href="/terms" className="text-primary underline">Terms of Service</Link>.
          </p>
        </div>
      </Container>
    </section>
  )
}

function AccessibilityPage() {
  return (
    <>
      <Head>
        <title>Accessibility — Halliard</title>
        <meta name="description" content="Halliard's commitment to WCAG 2.1 AA: how we test the app, known limitations, our Accessibility Conformance Report, and how to report a problem." />
        <link key="canonical" rel="canonical" href="https://www.halliardmedia.com/accessibility" />
      </Head>
      <LandingHeader href={SIGN_UP_URL} cta="Start planning free" />
      <main>
        <Hero />
        <Body />
      </main>
    </>
  )
}

type PageFlags = { disableNavbar?: boolean; fullWidth?: boolean; siteBg?: boolean }
Object.assign(AccessibilityPage as PageFlags, { disableNavbar: true, fullWidth: true, siteBg: true })

export default AccessibilityPage

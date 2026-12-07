import Link from 'next/link'
import React from 'react'
import { ArrowRight, ClipboardCheck } from 'lucide-react'
import { Container } from '../../../components/mmm/Container'
import { SOFT_BAND } from '../../../components/landing/kit'
import { ResearchShell } from '../../../components/research/ResearchShell'
import { PANEL_NAME, PRESS_EMAIL, RESEARCH_PATH } from '../../../lib/research/reports'

// How the Halliard Panel works. Everything here describes what Sounding
// actually does (quality checks, weighting, minimum cell size); change it only
// when the survey system changes.

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: 'Who answers',
    body: (
      <>
        <p>
          The {PANEL_NAME} is made up of U.S. adults, 18 and over, who take part online. They are recruited through established online research panels; each report names the sources used for that survey and the dates it was in the field.
        </p>
        <p>
          We never ask for a name. Answers are held under a pseudonymous ID, and no report contains anything that identifies a person.
        </p>
      </>
    ),
  },
  {
    title: 'How answers are checked',
    body: (
      <>
        <p>Every completed survey goes through automated checks before it counts:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>Attention-check questions with one right answer.</li>
          <li>Speed: finishing far faster than reading the questions allows.</li>
          <li>Straight-lining: the same answer down a whole grid.</li>
          <li>Open-ended answers that are blank, copied or off-topic.</li>
          <li>Device and network signals that suggest repeat or automated entries.</li>
        </ul>
        <p>
          One flag sends a response to manual review. Two or more flags, or signs of an automated browser on their own, mark it as likely fraud, and it is removed before any number is calculated.
        </p>
      </>
    ),
  },
  {
    title: 'How the numbers are weighted',
    body: (
      <p>
        People who take online surveys don&rsquo;t mirror the country exactly, so the answers that pass our checks are weighted to Census Bureau population figures for age, sex, region and education, using rim weighting (raking). Percentages are shares of the weighted total. The base printed under each chart is the number of people actually asked that question.
      </p>
    ),
  },
  {
    title: 'What we leave out',
    body: (
      <p>
        We never report a figure for a group of fewer than 50 respondents. A smaller group can swing on a handful of answers, so its number would say more about chance than about the group.
      </p>
    ),
  },
  {
    title: 'How precise the numbers are',
    body: (
      <>
        <p>
          Online panels are not random samples, so a textbook margin of error does not strictly apply. As a guide, a share near 50% from 1,000 respondents would be accurate to about ±3 points if the sample were random; for 500 respondents, about ±4.5 points; for 100, about ±10. Weighting widens these ranges a little.
        </p>
        <p>Differences of a few points, especially between small groups, should be read as no real difference.</p>
      </>
    ),
  },
  {
    title: 'What the numbers can’t tell you',
    body: (
      <ul className="list-disc space-y-1 pl-6">
        <li>The panel is online only, so people who rarely go online are under-represented even after weighting.</li>
        <li>These are people describing their own habits. Self-reports tend to overstate good habits and round up how often things happen; they are not meter or log data.</li>
        <li>A survey shows what people say at one moment. A single report can&rsquo;t show a trend.</li>
      </ul>
    ),
  },
  {
    title: 'What we do with the data',
    body: (
      <p>
        We publish only totals and breakdowns by group. We don&rsquo;t sell or share anyone&rsquo;s individual answers, and anyone who asks to have their answers deleted has them removed within 30 days.
      </p>
    ),
  },
]

export default function MethodologyPage() {
  return (
    <ResearchShell
      path={`${RESEARCH_PATH}/methodology`}
      title={`How the ${PANEL_NAME} Works: Method, Weighting and Limits | Halliard`}
      description={`How Halliard surveys American adults: who answers, the checks every response passes, how results are weighted to Census figures, and what the numbers can and can't tell you.`}
      eyebrow={
        <>
          <ClipboardCheck className="h-4 w-4" aria-hidden />
          Methodology
        </>
      }
      heading={`How the ${PANEL_NAME} works`}
      intro="Who answers our surveys, how every answer is checked and weighted, and the limits of what the numbers show."
    >
      <section className="pb-16 sm:pb-20">
        <Container className="max-w-3xl space-y-12">
          {SECTIONS.map(s => (
            <div key={s.title}>
              <h2 className="font-display text-2xl tracking-tight text-slate-900 sm:text-3xl">{s.title}</h2>
              <div className="mt-4 space-y-4 text-lg text-slate-700">{s.body}</div>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-16 sm:py-20" style={SOFT_BAND}>
        <Container className="max-w-3xl">
          <div className="rounded-2xl border border-tint bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl tracking-tight text-slate-900">Citing the {PANEL_NAME}</h2>
            <p className="mt-3 text-slate-700">
              Credit the {PANEL_NAME} and link to the report the number comes from. Each report gives its own citation, the exact wording of every question, and the base for every chart. For a breakdown we haven&rsquo;t published, email{' '}
              <a href={`mailto:${PRESS_EMAIL}`} className="font-semibold text-primary hover:underline">
                {PRESS_EMAIL}
              </a>
              .
            </p>
            <Link href={RESEARCH_PATH} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              See the research
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Container>
      </section>
    </ResearchShell>
  )
}

;(MethodologyPage as any).disableNavbar = true
;(MethodologyPage as any).fullWidth = true
;(MethodologyPage as any).siteBg = true

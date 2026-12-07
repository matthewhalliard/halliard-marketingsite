import type { ResearchReport } from './types'

// MADE-UP NUMBERS, for checking how a report looks. None of this is survey
// data, and none of it may be quoted. The page says so in a banner, asks not to
// be indexed, and returns 404 in production (see servableReports in reports.ts).
// The ads and streaming questions are the TV survey's real wording, so the
// layout is tested against real lengths.
export const SAMPLE_REPORT: ResearchReport = {
  slug: 'sample-report',
  sample: true,
  title: 'Sample report: TV viewing habits',
  description: 'A layout sample with made-up numbers. Not survey data.',
  headline: 'Sample: people who say they watch TV every day watch on 6 days in 10.',
  intro:
    'This page shows how a Halliard Panel report will look. Every number on it is invented for the layout. The real report replaces them with weighted results from the survey.',
  findings: [
    { text: 'Sample: of people who say they watch TV every day, the average watches on 4.2 days a week.', chartId: 'every-day-viewers' },
    { text: 'Sample: when the ads come on, 41% pick up their phone, more than do anything else.', chartId: 'during-ads' },
    { text: 'Sample: adults under 35 watch streaming apps on more days a week than TV channels; adults 55 and over do the opposite.', chartId: 'streaming-by-age' },
  ],
  charts: [
    {
      id: 'every-day-viewers',
      kind: 'column',
      unit: 'number',
      decimals: true,
      max: 7,
      title: 'Days a week "every day" viewers actually watch, by time of day',
      takeaway: 'Sample: "every day" TV viewers watch on about 6 days in 10.',
      data: [
        { label: 'Early morning', value: 4.3 },
        { label: 'Daytime', value: 4.6 },
        { label: 'Early evening', value: 4.4 },
        { label: 'Prime time', value: 5.7, highlight: true },
        { label: 'Late night', value: 4.8 },
      ],
      base: 'Sample: adults who said "every day" for that time of day, weighted.',
      question: 'In a typical week, on how many days do you watch TV channels at this time of day?',
    },
    {
      id: 'during-ads',
      kind: 'bar',
      unit: 'percent',
      title: 'What viewers do when the ads come on',
      takeaway: 'Sample: 41% of TV viewers pick up their phone when the ads come on.',
      data: [
        { label: 'Pick up my phone or another device', value: 41, highlight: true },
        { label: 'Keep watching', value: 24 },
        { label: 'Change the channel', value: 15 },
        { label: 'Leave the room', value: 12 },
        { label: 'Mute it', value: 8 },
      ],
      base: 'Sample: adults who watch TV channels, weighted.',
      question: 'When ads come on during TV channels, what do you usually do?',
    },
    {
      id: 'streaming-by-age',
      kind: 'column',
      unit: 'number',
      decimals: true,
      max: 7,
      title: 'Days a week on streaming apps, by age',
      takeaway: 'Sample: adults under 35 stream on 5 days a week.',
      data: [
        { label: '18–29', value: 5.1, highlight: true },
        { label: '30–44', value: 4.6 },
        { label: '45–59', value: 3.8 },
        { label: '60–69', value: 3.1 },
        { label: '70+', value: 2.4 },
      ],
      base: 'Sample: all adults, weighted.',
      question: 'In a typical week, on how many days do you watch shows or movies on a streaming app like Netflix, Hulu, Max or Prime Video?',
    },
  ],
  dataDate: 'Sample data',
  published: '2026-12-06',
  updated: '2026-12-06',
  method: {
    sample: 1000,
    fielded: 'Sample dates',
    sources: 'sample sources',
    notes: ['This is a layout sample. The real report states its own sample size, dates and sources here.'],
  },
}

import type { ResearchReport } from './types'

// The first Halliard Panel report: the TV survey (Sounding slug "tv"), fielded
// December 4 to 6, 2026. Numbers are from the 971 responses that passed every
// quality check (verdict "ok"); the 330 awaiting review and the 18 marked
// likely fraud are left out. Weighted with the same rim weights Halliard3's
// reach service uses (media_planner/sounding.py: age, sex, region, education).
// Effective sample size after weighting: 574.
//
// Bases: people who never watch TV channels were screened out at TV_EVER, so
// "all respondents" means adults who watch TV channels at least sometimes
// (971). The questions about ads, how people get TV, and channels were asked
// only of people who watch on at least one day in a typical week (855; 854 for
// channels).
export const TV_VIEWING_REPORT: ResearchReport = {
  slug: 'how-americans-watch-tv',
  title: 'How Americans Watch TV: Ads, Prime Time and Streaming',
  description:
    'Halliard Panel survey of 971 U.S. adults who watch TV channels: what they do when the ads come on, how they get TV, when they watch, and how streaming compares.',
  headline: 'Half of weekly TV viewers (49%) look at their phone or another screen when the ads come on. Only 21% keep watching.',
  intro:
    'We asked 971 American adults who watch TV channels such as ABC, CBS, NBC, FOX or cable how they watch: what they do during the ads, how the channels reach their home, when they watched yesterday, and how often they stream instead. Here is what they told us.',
  findings: [
    {
      text: '49% of adults who watch TV channels every week say they usually look at their phone or another screen when the ads come on. 21% keep watching.',
      chartId: 'during-ads',
    },
    {
      text: 'Younger viewers are likelier to reach for a screen during the ads: 56% of weekly viewers aged 18 to 34, against 44% of those 55 and over.',
      chartId: 'during-ads',
    },
    {
      text: 'The evening is still TV’s biggest time: 59% of viewers watched TV channels between 7 and 11 pm the day before they answered, more than at any other time.',
      chartId: 'yesterday',
    },
    {
      text: '41% of TV viewers aged 18 to 34 watch streaming apps on more days a week than they watch TV channels, against 19% of viewers 55 and over.',
      chartId: 'streaming-vs-tv',
    },
    {
      text: 'ABC (47%), NBC (46%) and CBS (43%) are each watched in a typical week by more than four in ten weekly TV viewers, ahead of FOX (34%) and ESPN (31%).',
      chartId: 'channels',
    },
    {
      text: 'Half of weekly viewers (52%) say they get TV channels through a live TV service such as YouTube TV, Hulu + Live TV, Sling or Fubo; 29% say cable and 20% an antenna.',
      chartId: 'tv-source',
    },
  ],
  charts: [
    {
      id: 'during-ads',
      kind: 'bar',
      unit: 'percent',
      title: 'What viewers do when the ads come on',
      takeaway: '49% of weekly TV viewers look at their phone or another screen when the ads come on.',
      data: [
        { label: 'Look at my phone or another screen', value: 49, highlight: true },
        { label: 'Keep watching', value: 21 },
        { label: 'Leave the room or mute it', value: 13 },
        { label: 'Fast-forward, if it’s recorded', value: 12 },
        { label: 'Switch channels', value: 4 },
      ],
      base: 'U.S. adults who watch TV channels at least one day a week, weighted. 855 people.',
      question: 'When ads come on during TV channels, what do you usually do?',
      note: 'One answer each. Shares may not add to 100 because of rounding.',
    },
    {
      id: 'yesterday',
      kind: 'bar',
      unit: 'percent',
      title: 'When people watched TV channels yesterday',
      takeaway: '59% of TV viewers watched in the evening, 7 to 11 pm, the day before they answered.',
      data: [
        { label: 'Evening, 7 to 11 pm', value: 59, highlight: true },
        { label: 'Late afternoon, 3 to 7 pm', value: 41 },
        { label: 'Early morning, 5 to 9 am', value: 28 },
        { label: 'Daytime, 9 am to 3 pm', value: 21 },
        { label: 'Late night, 11 pm to 2 am', value: 19 },
        { label: 'Didn’t watch TV channels yesterday', value: 19 },
      ],
      base: 'U.S. adults who watch TV channels, weighted. 971 people.',
      question: 'Yesterday, at which of these times did you watch TV channels? Choose all that apply.',
      note: 'People could choose more than one time, so shares add to more than 100.',
      max: 100,
    },
    {
      id: 'streaming-vs-tv',
      kind: 'column',
      unit: 'percent',
      title: 'Viewers who stream on more days a week than they watch TV channels, by age',
      takeaway: '41% of TV viewers under 35 stream on more days a week than they watch TV channels.',
      data: [
        { label: '18 to 34', value: 41, highlight: true },
        { label: '35 to 54', value: 29 },
        { label: '55 and over', value: 19 },
      ],
      base: 'U.S. adults who watch TV channels, weighted. 971 people: 268 aged 18 to 34, 389 aged 35 to 54, 314 aged 55 and over.',
      question:
        'In a typical week, on how many days do you watch TV channels? / In a typical week, on how many days do you watch shows or movies on a streaming app like Netflix, Hulu, Max or Prime Video?',
      note: 'Compares each person’s two answers. Across all ages, 29% stream on more days, 45% watch TV channels on more days, and 26% do both equally.',
      max: 100,
    },
    {
      id: 'channels',
      kind: 'bar',
      unit: 'percent',
      title: 'Channels watched in a typical week',
      takeaway: 'ABC, NBC and CBS each reach more than four in ten weekly TV viewers in a typical week.',
      data: [
        { label: 'ABC', value: 47, highlight: true },
        { label: 'NBC', value: 46, highlight: true },
        { label: 'CBS', value: 43, highlight: true },
        { label: 'FOX', value: 34 },
        { label: 'ESPN', value: 31 },
        { label: 'CNN', value: 21 },
        { label: 'Food Network', value: 19 },
        { label: 'Fox News', value: 17 },
        { label: 'Discovery', value: 16 },
        { label: 'History', value: 15 },
      ],
      base: 'U.S. adults who watch TV channels at least one day a week, weighted. 854 people.',
      question:
        'Which of these channels do you watch in a typical week? Live or recorded, at home or anywhere else. Choose all that apply.',
      note: 'The ten most-watched of the 20 channels listed. People could choose more than one.',
      max: 100,
    },
    {
      id: 'tv-source',
      kind: 'bar',
      unit: 'percent',
      title: 'How weekly viewers get TV channels at home',
      takeaway: '52% of weekly TV viewers say they get channels through a live TV service such as YouTube TV.',
      data: [
        { label: 'A live TV service (YouTube TV, Hulu + Live TV, Sling or Fubo)', value: 52, highlight: true },
        { label: 'Cable', value: 29 },
        { label: 'An antenna', value: 20 },
        { label: 'Satellite, such as DirecTV or Dish', value: 14 },
        { label: 'I only watch it somewhere else', value: 3 },
        { label: 'I’m not sure', value: 1 },
      ],
      base: 'U.S. adults who watch TV channels at least one day a week, weighted. 855 people.',
      question: 'How do you get TV channels at home? Choose all that apply.',
      note: 'People could choose more than one. An online sample includes more people who stream than the population as a whole, so read this as a sign of direction, not a household count.',
      max: 100,
    },
  ],
  dataDate: 'December 2026',
  published: '2026-12-07',
  updated: '2026-12-07',
  method: {
    sample: 971,
    fielded: 'December 4 to 6, 2026',
    sources: 'CloudResearch Connect',
    notes: [
      'People who said they never watch TV channels were thanked and screened out at the start, so every number here is about adults who watch TV channels at least sometimes.',
      'Questions about ads, how people get TV and which channels they watch were asked only of those who watch on at least one day in a typical week.',
      'After weighting, the sample is as precise as a random sample of about 570 people: about ±4 points on a share near 50% for the full sample, and wider for each age group.',
    ],
  },
}

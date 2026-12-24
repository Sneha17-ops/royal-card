export const WEDDING_CONFIG = {
  familyName: 'SINGH FAMILY',
  familySignOff: 'The Singh Family',
  mantra: '॥ श्री गणेशाय नमः ॥',
  kicker: 'With the Blessings of the Almighty & Elders',
  headlineTop: 'THE MOST AWAITED',
  headlineMain: 'WEDDING',
  headlineSub: 'OF OUR FAMILY',
  saveTheDateLabel: 'Save The Date',
  day: '27',
  monthYear: 'JANUARY 2027',
  weekday: 'Wednesday',
  city: 'Saharanpur',
  state: 'Uttar Pradesh',
  cityTagline: 'Land of Heritage & Royal Hospitality',
  eventDateISO: '2027-01-27T00:00:00+05:30',
  calendarTitle: 'Singh Family Royal Wedding — Save The Date',
  calendarLocation: 'Saharanpur, Uttar Pradesh, India',
  calendarDescription:
    'SINGH FAMILY INVITES YOU TO THE MOST AWAITED WEDDING OF OUR FAMILY. Date: 27 January 2027 (Wednesday). City: Saharanpur. Formal invitation and exact venue details to follow soon.',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Saharanpur%2C+Uttar+Pradesh%2C+India',

  /**
   * Optional real Shehnai MP3 track:
   * To play your own recorded Shehnai song instead of the built-in live Web Audio Shehnai ensemble,
   * place an MP3 file at: public/audio/shehnai.mp3
   * and change customAudioSrc below to: '/audio/shehnai.mp3'
   */
  customAudioSrc: null,

  festivities: [
    {
      id: 'haldi',
      number: '01',
      title: 'Mehfil-e-Haldi',
      badge: 'Coming Soon',
      featured: false,
      accent: 'marigold',
      tagline: 'Sun-drenched marigold hues & joyful turmeric rituals',
      detail:
        'A golden morning filled with sacred turmeric blessings, fragrant marigold showers, warmth, laughter, and folk melodies celebrating new beginnings.',
    },
    {
      id: 'sangeet',
      number: '02',
      title: 'Mehendi & Sangeet',
      badge: 'Coming Soon',
      featured: false,
      accent: 'emerald',
      tagline: 'Intricate henna artistry & glittering music night',
      detail:
        'Adorned palms painted in heirloom motifs followed by an enchanting royal evening of music, dance, lights, and cherished family memories.',
    },
    {
      id: 'wedding',
      number: '03',
      title: 'The Royal Wedding',
      badge: '27 Jan 2027',
      featured: true,
      accent: 'crimson',
      tagline: 'The most awaited sacred union in Saharanpur',
      detail:
        'With the grace of the Almighty and blessings of our elders, two traditions unite forever in a timeless celebration of love and heritage.',
    },
    {
      id: 'reception',
      number: '04',
      title: 'Blessings & Reception',
      badge: 'Coming Soon',
      featured: false,
      accent: 'gold',
      tagline: 'An intimate royal feast & warm Aashirwad',
      detail:
        'A gracious evening celebrating togetherness, heartfelt blessings from loved ones, royal hospitality, and joyful beginnings ahead.',
    },
  ],

  blessingsMessage: {
    mantraHindi: '॥ शुभ विवाह ॥',
    title: 'With Folded Hands & Full Hearts',
    subtitleHindi: 'सादर निमंत्रण एवं आशीर्वाद की आकांक्षा',
    bodyEnglish:
      'No grand palace or royal celebration is complete without the warmth of loved ones. With deep humility and heartfelt joy, the Singh Family politely invites you to grace our wedding celebration in Saharanpur and bless the union with your precious presence, love, and eternal aashirwad.',
    quoteHindi: 'आपके स्नेह, शुभ उपस्थिति एवं हार्दिक आशीर्वाद की विनम्र प्रतीक्षा है।',
    closingNote: 'Formal invitation & venue details will be shared with love soon.',
    signOffTitle: 'With Respect, Warmth & Gratitude',
  },
};

export const CHAPTERS = [
  { id: 'announcement', label: 'Invite', title: 'Royal Announcement' },
  { id: 'date', label: 'Date', title: 'Auspicious Date' },
  { id: 'blessings', label: 'Blessings', title: 'With Folded Hands' },
];

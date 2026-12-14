/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  WEDDING CONFIGURATION — the single source of truth for the invitation.
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every name, date, time, venue, family entry, photograph and music setting
 *  shown on the website lives in this file. Edit values here; the components
 *  only read from it.
 *
 *  Photographs: drop the image into `public/photos/` and set `src` to
 *  `/photos/<file>.jpg`. Set `aspectRatio` to the photo's own ratio
 *  (width / height, e.g. '4 / 5') so nothing is cropped awkwardly, and use
 *  `position` (CSS object-position) to keep faces in frame.
 *
 *  `verify: true` marks entries that were hard to read in the printed
 *  invitation. They are shown exactly as supplied; please confirm each one
 *  against the original card (and remove the flag) before sharing widely.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Photo = {
  /** Path under /public, e.g. '/photos/bride.jpg'. `null` shows an elegant placeholder. */
  src: string | null
  alt: string
  /** CSS aspect-ratio of the photo / frame, e.g. '4 / 5', '3 / 4', '16 / 9'. */
  aspectRatio: string
  /** CSS object-position, e.g. 'center 30%'. */
  position?: string
}

export type WeddingEvent = {
  id: string
  number: string
  nameHi: string
  nameEn: string
  day: 'day1' | 'day2'
  dateLabel: string
  time: string
  /** Shown when the invitation names a venue for this event. */
  venue?: { name: string; lines: string[]; mapUrl?: string }
  poem?: string[]
  /** Ceremony illustration shown above the event details. */
  photo?: Photo
  /** true = an editable line written for the website, not printed on the card. */
  poemIsSuggestion?: boolean
  featured?: boolean
}

export type FamilyEntry = { text: string; verify?: boolean }
export type FamilyGroup = { title: string; entries: FamilyEntry[] }
export type FamilyBlock = { heading: string; groups: FamilyGroup[]; footer?: string }

export const wedding = {
  site: {
    /** Public URL used for link previews (WhatsApp, iMessage, social). */
    url: 'https://ronakbaniya2104-gif.github.io/rishabh-sakshi-wedding/',
    title: 'Rishabh & Sakshi · Wedding Invitation · 19–20 December 2026',
    description:
      'With the blessings of our families, the Jain family invites you to celebrate the wedding of Rishabh & Sakshi on 19–20 December 2026 in Guna, Madhya Pradesh.',
    previewImage: 'https://ronakbaniya2104-gif.github.io/rishabh-sakshi-wedding/img/og-preview.jpg',
  },

  couple: {
    groom: 'Rishabh',
    bride: 'Sakshi',
    groomHi: 'ऋषभ',
    brideHi: 'साक्षी',
  },

  hero: {
    blessing: 'With the blessings of our families',
    tagline: 'A celebration of love & togetherness',
    dates: '19–20 December 2026',
    imageWide: 'img/hero-wide.jpg',
    imageTall: 'img/hero-tall.jpg',
  },

  invitation: {
    titleHi: 'मंगल परिणय',
    titleEn: 'Rishabh sang Sakshi',
    date: '20 December 2026',
    familyLabel: 'With love and blessings',
    familyName: 'Jain Family',
    message: [
      'With immense happiness and the blessings of our elders, we invite you to celebrate the beautiful union of Rishabh and Sakshi.',
      'Your presence, love and blessings will make these precious moments even more memorable.',
    ],
    messageHi: [
      ['स्नेह, संस्कार और आशीर्वाद के संग,', 'एक नए रिश्ते की शुरुआत।'],
      ['आपकी उपस्थिति से', 'हमारा यह शुभ अवसर और भी खास बनेगा।'],
    ],
  },

  bride: {
    label: 'Bride',
    honorificHi: 'सौ. कां. साक्षी',
    name: 'Sakshi',
    relations: [
      {
        label: 'Granddaughter of',
        lines: ['स्वर्गीय श्री मिश्रीलाल जी', 'स्वर्गीय श्रीमती गुलाबबाई जैन'],
      },
      {
        label: 'Daughter of',
        lines: ['श्री राजेन्द्र कुमार जी', 'श्रीमती सविता जैन (दरवाजा वाले)'],
      },
      { label: 'Residence', lines: ['अशोकनगर, मध्य प्रदेश'] },
    ],
    photo: {
      src: 'photos/bride.jpg',
      alt: 'Illustrated bridal portrait of Sakshi',
      aspectRatio: '4 / 5',
      position: 'center 30%',
    } as Photo,
  },

  groom: {
    label: 'Groom',
    honorificHi: 'चि. ऋषभ',
    name: 'Rishabh',
    relations: [
      {
        label: 'Grandson of',
        lines: ['स्वर्गीय श्री बाबूलाल जी', 'स्वर्गीय श्रीमती असर्फीबाई जैन'],
      },
      {
        label: 'Son of',
        lines: ['स्वर्गीय श्री महेंद्र कुमार जी (शिक्षक)', 'श्रीमती अनीता जैन'],
      },
      { label: 'Residence', lines: ['कठियाई, जिला गुना, मध्य प्रदेश'] },
    ],
    photo: {
      src: 'photos/groom.jpg',
      alt: 'Illustrated portrait of Rishabh in an ivory sherwani',
      aspectRatio: '4 / 5',
      position: 'center 30%',
    } as Photo,
  },

  countdown: {
    titleHi: 'पाणिग्रहण संस्कार',
    label: 'Counting the moments until',
    /** 20 December 2026, 02:00 PM India Standard Time (Asia/Kolkata, UTC+05:30). */
    target: '2026-12-20T14:00:00+05:30',
    timeLabel: 'Sunday, 20 December 2026 · 02:00 PM IST',
    arrivedMessage: 'The auspicious moment has arrived',
    afterMessage: 'Thank you for blessing Rishabh & Sakshi',
    couplePhoto: {
      src: 'photos/couple.jpg',
      alt: 'Illustration of Rishabh and Sakshi together',
      aspectRatio: '3 / 2',
      position: 'center',
    } as Photo,
  },

  days: {
    day1: {
      id: 'day-one',
      label: 'Day One',
      date: 'Saturday, 19 December 2026',
      titleHi: 'शुभारंभ',
      intro: 'An evening of blessings, devotion and song.',
    },
    day2: {
      id: 'day-two',
      label: 'Day Two',
      date: 'Sunday, 20 December 2026',
      titleHi: 'शुभ विवाह',
      intro: 'The sacred union, the baraat and a day of togetherness.',
    },
  },

  /** Programme note shown for events whose venue is not printed separately. */
  programmeNote: 'Part of the wedding programme',

  events: [
    {
      id: 'tika-godi',
      number: '01',
      nameHi: 'टीका-गोदी एवं फलदान',
      nameEn: 'Tika-Godi & Faldaan',
      day: 'day1',
      dateLabel: 'Saturday, 19 December 2026',
      time: '02:00 PM onwards',
      photo: { src: 'photos/events/tika-godi.webp', alt: 'Illustration for tika godi ceremony', aspectRatio: '4 / 3' },
      poem: ['शुभ शुरुआत के संग,', 'खुशियों का पहला रंग।'],
    },
    {
      id: 'bhaktamar',
      number: '02',
      nameHi: 'श्री भक्तामर जी पाठ',
      nameEn: 'Shri Bhaktamar Ji Path',
      day: 'day1',
      dateLabel: 'Saturday, 19 December 2026',
      time: '07:00 PM',
      photo: { src: 'photos/events/bhaktamar-path.webp', alt: 'Illustration for bhaktamar ceremony', aspectRatio: '4 / 3' },
      poem: ['भक्ति के स्वर, मंगल की कामना,', 'प्रभु चरणों में शुभ भावना।'],
      poemIsSuggestion: true,
    },
    {
      id: 'mahila-sangeet',
      number: '03',
      nameHi: 'श्री वैवाहिक गीत एवं महिला संगीत',
      nameEn: 'Vaivahik Geet & Mahila Sangeet',
      day: 'day1',
      dateLabel: 'Saturday, 19 December 2026',
      time: '08:30 PM onwards',
      photo: { src: 'photos/events/mahila-sangeet.webp', alt: 'Illustration for mahila sangeet ceremony', aspectRatio: '4 / 3' },
      poem: ['सुरों की महफिल, खुशियों की रात,', 'गीतों में सजे रिश्तों के जज़्बात।'],
    },
    {
      id: 'dev-darshan',
      number: '04',
      nameHi: 'देव दर्शन',
      nameEn: 'Dev Darshan',
      day: 'day2',
      dateLabel: 'Sunday, 20 December 2026',
      time: '09:00 AM',
      photo: { src: 'photos/events/dev-darshan.webp', alt: 'Illustration for dev darshan ceremony', aspectRatio: '4 / 3' },
      poem: ['प्रभु के दर्शन, मन में विश्वास,', 'मंगलमय हो हर पल, हर श्वास।'],
      poemIsSuggestion: true,
    },
    {
      id: 'chadhawa',
      number: '05',
      nameHi: 'चढ़ावा',
      nameEn: 'Chadhawa',
      day: 'day2',
      dateLabel: 'Sunday, 20 December 2026',
      time: '11:00 AM',
      photo: { src: 'photos/events/chadhawa.webp', alt: 'Illustration for chadhawa ceremony', aspectRatio: '4 / 3' },
      poem: ['स्नेह की सौगात, आशीष का उपहार,', 'सजे नए रिश्ते का सुंदर संसार।'],
      poemIsSuggestion: true,
    },
    {
      id: 'panigrahan',
      number: '06',
      nameHi: 'पाणिग्रहण संस्कार',
      nameEn: 'Panigrahan Sanskar',
      day: 'day2',
      dateLabel: 'Sunday, 20 December 2026',
      time: '02:00 PM',
      photo: { src: 'photos/events/panigrahan-sanskar.webp', alt: 'Illustration for panigrahan ceremony', aspectRatio: '4 / 3' },
      poem: ['सात फेरों के साथ,', 'शुरू होगा उम्रभर का साथ।'],
      featured: true,
    },
    {
      id: 'baraat',
      number: '07',
      nameHi: 'बारात',
      nameEn: 'Baraat',
      day: 'day2',
      dateLabel: 'Sunday, 20 December 2026',
      time: '05:00 PM',
      photo: { src: 'photos/events/baraat.webp', alt: 'Illustration for baraat ceremony', aspectRatio: '4 / 3' },
      poem: ['ढोल-नगाड़ों की गूँज के साथ,', 'चली खुशियों से सजी बारात।'],
      poemIsSuggestion: true,
    },
  ] satisfies WeddingEvent[] as WeddingEvent[],

  /**
   * Event 08. Timing is preserved exactly as printed on the invitation
   * (04:30 PM onwards, until the arrival of guests), even though the Baraat
   * is listed at 05:00 PM.
   */
  aashirwad: {
    id: 'aashirwad',
    number: '08',
    nameHi: 'आशीर्वाद समारोह एवं स्वरुचिभोज',
    nameEn: 'Aashirwad Samaroh & Swaruchibhoj',
    dateLabel: 'Sunday, 20 December 2026',
    time: '04:30 PM onwards',
    timeNote: 'Until the arrival of guests',
    tagline: 'संस्कारों भरी रिश्तों की प्रीत',
    photo: { src: 'photos/events/aashirwad-samaroh.webp', alt: 'Illustration of the Aashirwad Samaroh celebration', aspectRatio: '4 / 3' } as Photo,
    venue: {
      name: 'Hotel Narayan',
      lines: ['जज्जी बस स्टैंड के सामने,', 'गुना, मध्य प्रदेश।'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hotel+Narayan+Jajji+Bus+Stand+Guna+Madhya+Pradesh',
    },
  },

  family: {
    titleHi: 'परिवार एवं आत्मीयजन',
    subtitle: 'With love, blessings & warm regards',
    blocks: [
      {
        heading: 'स्वागताकांक्षी',
        groups: [
          {
            title: 'भुआजी-फुफाजी',
            entries: [
              { text: 'श्रीमती चित्रलेखा – श्री महेंद्र कुमार जी जैन (शिवपुरी)' },
              { text: 'श्रीमती निर्मला – श्री नरेश जी जैन (विदिशा)' },
              { text: 'श्रीमती उषा जैन – श्री राजकुमार जी (कुंवरराज)', verify: true },
              { text: 'श्रीमती ज्योति जैन – श्री अनिल जी (टीकमगढ़)' },
            ],
          },
          {
            title: 'दीदी-जीजाजी',
            entries: [
              { text: 'श्रीमती दीपिका जैन – राहुल जी कासलीवाल (इंदौर)' },
              { text: 'श्रीमती सीमा जैन – प्रवीन जी बड़जात्या (खातिगांव)', verify: true },
            ],
          },
        ],
      },
      {
        heading: 'ननिहाल पक्ष',
        groups: [
          {
            title: 'मामाजी-मामीजी',
            entries: [
              { text: 'श्रीमती विजय जैन – घ.प. सुतीशेष विमल जी जैन (विदिशा)', verify: true },
              {
                text: 'श्रीमती विमलादेवी – घ.प. सुतीशेष दिनेश कुमार जैन (नानाजी-नानाजी), कुंवरराज',
                verify: true,
              },
            ],
          },
          {
            title: 'मामाजी-मामीजी',
            entries: [
              { text: 'श्री संजय जी – श्रीमती जूली जैन' },
              { text: 'श्री अमित जी – श्रीमती अमिता जैन' },
              { text: 'श्री रजनीश जी – श्रीमती मृजु जैन', verify: true },
              { text: 'श्री आशीष जी – श्रीमती श्वेता जैन' },
              { text: 'श्री अंकित जी – श्रीमती मेघा जैन' },
              { text: 'श्री अर्पित जैन – श्रीमती पूनम जैन' },
            ],
          },
        ],
      },
      {
        heading: 'विनीत',
        groups: [
          {
            title: '',
            entries: [
              { text: 'श्रीमती अनीता जैन' },
              { text: 'घ.प. सुतीशेष श्री महेंद्र कुमार जी जैन (शिक्षक)', verify: true },
              { text: 'श्रीमती नीलू जैन – सुरेंद्र कुमार जी' },
              { text: 'श्रीमती अनीता – नरेंद्र कुमार जी' },
            ],
          },
        ],
        footer: 'कठियाई, जिला गुना (म.प्र.)',
      },
    ] satisfies FamilyBlock[] as FamilyBlock[],
  },

  closing: {
    titleHi: 'मंगल परिणय',
    label: 'With love & blessings',
    invitationHi: [
      ['आप सपरिवार सादर आमंत्रित हैं।'],
      ['हमारे जीवन के इस शुभ अवसर पर', 'आपकी उपस्थिति और आशीर्वाद', 'हमारे लिए अनमोल होंगे।'],
    ],
    messageEn: ['Your gracious presence will make', 'our celebration even more special.'],
    welcome: 'We heartily welcome you',
    tagline: 'संस्कारों भरी रिश्तों की प्रीत',
    photo: { src: 'photos/events/aashirwad-samaroh.webp', alt: 'Illustration of the Aashirwad Samaroh celebration', aspectRatio: '4 / 3' } as Photo,
    address: 'कठियाई, जिला गुना, मध्य प्रदेश।',
  },

  music: {
    /**
     * Optional licensed instrumental track (e.g. '/audio/wedding-theme.mp3').
     * When `null`, or if the file fails to load, the site plays its own
     * original, live-composed santoor, bansuri & tanpura score in Raag Yaman.
     */
    src: null as string | null,
    title: 'Raag Yaman · santoor, bansuri & tanpura',
    volume: 0.6,
  },
}

/** Section order for the floating navigation. Bride always precedes groom. */
export const sections = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'bride', label: 'The Bride' },
  { id: 'groom', label: 'The Groom' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'day-one', label: '19 December' },
  { id: 'day-two', label: '20 December' },
  { id: 'aashirwad', label: 'Aashirwad' },
  { id: 'family', label: 'Family' },
  { id: 'closing', label: 'Welcome Note' },
] as const

/** Build an optimized Netlify Image CDN URL for a file in /public. */
export function cdn(src: string, width: number, quality = 78) {
  return src
}

/**
 * ============================================================================
 *  ROMANTIC BIRTHDAY GIFT — CENTRAL CONFIGURATION FILE
 * ============================================================================
 *  Edit ONLY this file to customize every name, date, caption, letter,
 *  quiz question, and coupon across the entire website!
 *
 *  Photos: Drop your photos into `public/photos/` named:
 *          photo1.jpg, photo2.jpg, photo3.jpg, photo4.jpg, photo5.jpg, photo6.jpg
 *          (or change the paths below to match your filenames).
 *
 *  Music:  Drop your favorite song into `public/music/song.mp3`.
 *          If no song file is present, the music player hides automatically.
 * ============================================================================
 */

export interface TimelineMoment {
  id: string;
  date: string;
  title: string;
  note: string;
  photo: string;
  photoAlt: string;
}

export interface MemoryPhoto {
  id: string;
  src: string;
  caption: string;
  date: string;
  tiltDeg: number;
}

export interface LoveReason {
  id: string;
  frontTitle: string;
  backNote: string;
}

export interface OpenWhenLetter {
  id: string;
  label: string;
  moodTag: string;
  title: string;
  body: string[];
  signOff: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  sweetNote: string;
}

export interface LoveCoupon {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  validNote: string;
}

export const siteConfig = {
  // --------------------------------------------------------------------------
  // 1. NAMES & PERSONAL DETAILS
  //    Change `herName` once here and it updates everywhere on the website!
  // --------------------------------------------------------------------------
  herName: "[HER NAME]",
  nickname: "[NICKNAME]",
  yourName: "[YOUR NAME]",

  // --------------------------------------------------------------------------
  // 2. IMPORTANT DATES
  //    - `birthdayDate`: Set to "YYYY-MM-DD" (e.g. "2002-09-18") for the live
  //      India Time (IST) countdown & automatic Birthday Day celebration!
  //      Keep "[BIRTHDAY DATE]" as a placeholder until you fill it in.
  //    - `anniversaryDate`: Set to "YYYY-MM-DD" (e.g. "2023-05-10") for the
  //      live Days / Hours / Minutes / Seconds love counter.
  // --------------------------------------------------------------------------
  birthdayDate: "[BIRTHDAY DATE]",
  anniversaryDate: "[ANNIVERSARY DATE]",

  // --------------------------------------------------------------------------
  // 3. BACKGROUND MUSIC
  //    Place your MP3 file at `public/music/song.mp3`.
  // --------------------------------------------------------------------------
  music: {
    src: "/music/song.mp3",
    songTitle: "Our Song",
  },

  // --------------------------------------------------------------------------
  // 4. SECTION 1: OPENING GIFT BOX
  // --------------------------------------------------------------------------
  giftBox: {
    eyebrow: "A little birthday surprise",
    headlineSuffix: "this is for you",
    subtext: "Turn up your volume, take a deep breath, and tap the ribbon to open your keepsake.",
    buttonLabel: "Open Your Gift",
  },

  // --------------------------------------------------------------------------
  // 5. SECTION 2: BIRTHDAY HERO & COUNTDOWN (INDIA TIME / IST)
  // --------------------------------------------------------------------------
  hero: {
    kicker: "For my favorite person in the world",
    titlePrefix: "Happy Birthday,",
    subtitle:
      "Every quiet morning, every loud laugh, and every ordinary Tuesday feels softer and brighter because you are in it, [NICKNAME].",
    celebrationHeadline: "Happy Birthday Day!",
    celebrationMessage:
      "Today the whole day belongs to you. May this year bring you gentle mornings, wild joy, and every dream you keep tucked in your heart.",
    countdownLabel: "Counting down to [BIRTHDAY DATE] · India Time",
    previewCelebrationLabel: "Preview Birthday Celebration",
    backToCountdownLabel: "Show Countdown",
  },

  // --------------------------------------------------------------------------
  // 6. SECTION 3: INTERACTIVE BIRTHDAY CAKE
  // --------------------------------------------------------------------------
  cake: {
    heading: "Make a Birthday Wish",
    subheading: "Tap each glowing candle one by one to blow them out.",
    candleCount: 5,
    wishTitle: "Your wish is tucked among the stars",
    wishMessage:
      "Whatever you just wished for, [NICKNAME], I hope I get to spend all my days helping it come true.",
    relightLabel: "Relight Candles",
  },

  // --------------------------------------------------------------------------
  // 7. SECTION 4: LOVE COUNTER
  // --------------------------------------------------------------------------
  loveCounter: {
    heading: "Every Second With You",
    subheading: "Counting every heartbeat together since [ANNIVERSARY DATE]",
    footerNote: "And somehow, it still feels like we are only getting started.",
  },

  // --------------------------------------------------------------------------
  // 8. SECTION 5: OUR STORY (TIMELINE)
  // --------------------------------------------------------------------------
  story: {
    heading: "Our Story So Far",
    subheading: "Little chapters I never want to forget.",
    moments: [
      {
        id: "moment-1",
        date: "Chapter One",
        title: "The First Coffee & Long Talks",
        note: "Two warm cups, nervous smiles, and hours that slipped by in what felt like five minutes. I still remember how easily you made me laugh.",
        photo: "/photos/photo1.jpg",
        photoAlt: "Two coffee cups beside pink peonies on a sunlit cafe table",
      },
      {
        id: "moment-2",
        date: "Golden Afternoon",
        title: "Sunlit Meadow Picnic",
        note: "Strawberries, wildflowers, and golden hour light catching your smile. That afternoon felt like stepping inside a warm daydream.",
        photo: "/photos/photo2.jpg",
        photoAlt: "Golden hour picnic blanket with wildflowers and sparkling glasses",
      },
      {
        id: "moment-3",
        date: "Twilight Walk",
        title: "Under the Fairy Lights",
        note: "Walking slowly with your hand in mine while the evening sky turned lavender. Nowhere to rush, nothing else needed.",
        photo: "/photos/photo3.jpg",
        photoAlt: "Couple walking hand in hand under warm fairy lights and cherry blossoms",
      },
      {
        id: "moment-4",
        date: "Little Surprises",
        title: "Roses & Handwritten Notes",
        note: "Saving little notes and tucking flowers into ordinary days just to watch your eyes light up.",
        photo: "/photos/photo4.jpg",
        photoAlt: "Blush garden roses beside a handwritten love note and gold pen",
      },
    ] as TimelineMoment[],
  },

  // --------------------------------------------------------------------------
  // 9. SECTION 6: MEMORY WALL (POLAROID GALLERY)
  // --------------------------------------------------------------------------
  memoryWall: {
    heading: "Our Memory Wall",
    subheading: "Tap any polaroid to open it full screen and swipe through our favorite frames.",
    photos: [
      {
        id: "mem-1",
        src: "/photos/photo1.jpg",
        caption: "Morning coffee & peonies — still my favorite way to start the day.",
        date: "Spring Morning",
        tiltDeg: -3,
      },
      {
        id: "mem-2",
        src: "/photos/photo2.jpg",
        caption: "Golden hour picnic when time slowed down just for us.",
        date: "Golden Hour",
        tiltDeg: 2.5,
      },
      {
        id: "mem-3",
        src: "/photos/photo3.jpg",
        caption: "Late walks under fairy lights, never wanting to head home.",
        date: "Evening Stroll",
        tiltDeg: -2,
      },
      {
        id: "mem-4",
        src: "/photos/photo4.jpg",
        caption: "Blush roses and notes I could never say out loud fast enough.",
        date: "Sweetest Note",
        tiltDeg: 3.5,
      },
      {
        id: "mem-5",
        src: "/photos/photo5.jpg",
        caption: "Cotton candy skies and footprints disappearing into the tide.",
        date: "By the Sea",
        tiltDeg: -2.5,
      },
      {
        id: "mem-6",
        src: "/photos/photo6.jpg",
        caption: "Sparklers and your laugh — the prettiest sound I know.",
        date: "Celebration Night",
        tiltDeg: 2,
      },
    ] as MemoryPhoto[],
  },

  // --------------------------------------------------------------------------
  // 10. SECTION 7: REASONS I LOVE YOU (FLIP CARDS)
  // --------------------------------------------------------------------------
  reasons: {
    heading: "Reasons I Love You",
    subheading: "Tap any card to turn it over.",
    cards: [
      {
        id: "r1",
        frontTitle: "Your Laugh",
        backNote: "The way your whole face lights up before you even finish a joke—it fixes my worst days instantly.",
      },
      {
        id: "r2",
        frontTitle: "Your Gentle Heart",
        backNote: "You remember tiny details about the people you love and care so deeply without even trying.",
      },
      {
        id: "r3",
        frontTitle: "The Way You Listen",
        backNote: "When I talk to you, you make me feel truly heard, understood, and safe.",
      },
      {
        id: "r4",
        frontTitle: "Your Cozy Energy",
        backNote: "Even doing absolutely nothing together feels like the best plan in the world.",
      },
      {
        id: "r5",
        frontTitle: "Your Quiet Strength",
        backNote: "You handle hard moments with so much grace, and you inspire me every single day.",
      },
      {
        id: "r6",
        frontTitle: "Being Completely You",
        backNote: "Your sleepy voice, your random midnight thoughts, your stubbornness—every piece of you is home.",
      },
    ] as LoveReason[],
  },

  // --------------------------------------------------------------------------
  // 11. SECTION 8: THE LOVE LETTER (WAX-SEALED ENVELOPE)
  // --------------------------------------------------------------------------
  loveLetter: {
    heading: "A Letter For You",
    subheading: "Tap the wax seal to open your birthday letter.",
    envelopeLabel: "For [HER NAME]",
    openButtonLabel: "Break Wax Seal & Read",
    closeButtonLabel: "Fold Letter Back",
    salutation: "My Dearest [NICKNAME],",
    paragraphs: [
      "If I could wrap up every quiet moment we have shared and tie a ribbon around it, it still wouldn't come close to showing how grateful I am for you.",
      "Thank you for bringing warmth into my days, for holding my hand through every high and low, and for making life feel infinitely softer just by being in it.",
      "On your birthday, I hope you feel celebrated in every little way—not just today, but on every ordinary day ahead of us. You deserve all the tenderness, laughter, and magic this world can offer.",
    ],
    closing: "Always & endlessly yours,",
    signature: "[YOUR NAME]",
  },

  // --------------------------------------------------------------------------
  // 12. SECTION 9: "OPEN WHEN..." LETTERS
  // --------------------------------------------------------------------------
  openWhen: {
    heading: "Open When...",
    subheading: "Four little letters kept safely for the days you need them most.",
    letters: [
      {
        id: "sad",
        label: "Open when you're sad",
        moodTag: "For heavy days",
        title: "When the day feels a little too heavy",
        body: [
          "Hey [NICKNAME], take a slow breath right now. You do not have to carry everything all by yourself today.",
          "Whatever is making your heart ache, remember it is okay to pause, cry it out, or just curl up and rest. I am always right in your corner, holding space for you.",
          "Text or call me whenever you're ready—we don't even have to talk, I'll just stay on the line with you.",
        ],
        signOff: "Sending you the longest hug, [YOUR NAME]",
      },
      {
        id: "happy",
        label: "Open when you're happy",
        moodTag: "For glowing days",
        title: "When your heart is full of sunshine",
        body: [
          "I love knowing you're smiling right now! Whatever wonderful thing just happened, savor every single second of it.",
          "You work so hard and radiate so much kindness—you deserve every bit of joy that finds you.",
          "Tell me all about it so I can celebrate right beside you!",
        ],
        signOff: "Your biggest cheerleader, [YOUR NAME]",
      },
      {
        id: "missing",
        label: "Open when you're missing me",
        moodTag: "For quiet nights",
        title: "When miles or minutes feel too long",
        body: [
          "If you opened this because you miss me, I guarantee I am already thinking about you too.",
          "Close your eyes for five seconds and imagine my hand holding yours. Look through our Memory Wall above, pick your favorite frame, and remember how close the next hug is.",
          "No distance ever changes how close you are to my heart, [NICKNAME].",
        ],
        signOff: "Counting down until I see you, [YOUR NAME]",
      },
      {
        id: "angry",
        label: "Open when you're angry at me",
        moodTag: "Peace offering",
        title: "When I messed up & owe you a hug",
        body: [
          "Okay, pause before you glare at me through the screen—I am genuinely sorry for whatever silly thing I did or said.",
          "Even when we disagree or I get it wrong, you matter infinitely more to me than being right. Let's talk it through gently when you're ready.",
          "Also, feel free to scroll straight down and cash in the 'You Win the Argument' coupon. No questions asked.",
        ],
        signOff: "Humbly yours (and bringing snacks), [YOUR NAME]",
      },
    ] as OpenWhenLetter[],
  },

  // --------------------------------------------------------------------------
  // 13. SECTION 10: COUPLE GAMES (QUIZ + MEMORY MATCH)
  // --------------------------------------------------------------------------
  games: {
    heading: "Little Games For Us",
    subheading: "Test your memory of us, or match our favorite snapshots.",
    quizTitle: "How Well Do You Know Us?",
    memoryTitle: "Memory Match",
    quizQuestions: [
      {
        id: 1,
        question: "What is my favorite sound in the entire world?",
        options: [
          "Rain on a Sunday window",
          "Your laugh when you can't stop giggling",
          "Ocean waves at sunset",
          "Coffee pouring in the morning",
        ],
        correctIndex: 1,
        sweetNote: "Every single time you laugh, my heart melts a little more.",
      },
      {
        id: 2,
        question: "What is our ideal cozy weekend plan?",
        options: [
          "Waking up at 5 AM for errands",
          "Good food, slow walks, and staying up talking",
          "Sitting in silent traffic",
          "Cleaning out the closet",
        ],
        correctIndex: 1,
        sweetNote: "Slow mornings and late-night talks with you beat everything else.",
      },
      {
        id: 3,
        question: "Who falls asleep first when we're watching a movie?",
        options: [
          "You, ten minutes into the opening scene",
          "Me, pretending I'm just resting my eyes",
          "Neither of us, we finish a whole trilogy",
          "We pause every five minutes to talk",
        ],
        correctIndex: 0,
        sweetNote: "And honestly, watching you sleep peacefully is my favorite movie anyway.",
      },
      {
        id: 4,
        question: "What do I always notice first when I see you?",
        options: [
          "What time it is",
          "Your smile and the warmth in your eyes",
          "The weather outside",
          "My phone notifications",
        ],
        correctIndex: 1,
        sweetNote: "It feels like the whole room softens the moment you walk in.",
      },
    ] as QuizQuestion[],
  },

  // --------------------------------------------------------------------------
  // 14. SECTION 11: LOVE COUPONS (SCRATCH CARDS)
  // --------------------------------------------------------------------------
  coupons: {
    heading: "Your Birthday Love Coupons",
    subheading: "Scratch off the gold foil to reveal each gift. Redeemable anytime!",
    coupons: [
      {
        id: "coupon-date",
        title: "Dream Date Night",
        subtitle: "Dressed up, candlelight, and my undivided attention—planned completely by me.",
        code: "LOVE-DATE-01",
        validNote: "Redeem anytime · Never expires",
      },
      {
        id: "coupon-hug",
        title: "One Free Giant Hug",
        subtitle: "A full two-minute squeeze with zero rushing, redeemable morning or midnight.",
        code: "WARM-HUG-02",
        validNote: "Unlimited refills · Never expires",
      },
      {
        id: "coupon-argument",
        title: "You Win the Argument",
        subtitle: "Instant truce! Play this card and I immediately admit you were right all along.",
        code: "ALWAYS-RIGHT-03",
        validNote: "Single use · Use wisely, [NICKNAME]",
      },
      {
        id: "coupon-food",
        title: "Her Choice of Food",
        subtitle: "Cravings at 2 PM or 2 AM? You pick the restaurant or dish, and I make it happen.",
        code: "SNACK-QUEEN-04",
        validNote: "Dessert included · Never expires",
      },
    ] as LoveCoupon[],
  },
} as const;

/**
 * Helper to inject `siteConfig.herName`, `siteConfig.nickname`, `siteConfig.yourName`,
 * `siteConfig.birthdayDate`, and `siteConfig.anniversaryDate` wherever placeholders appear
 * inside config strings so changing `herName` once updates everything automatically!
 */
export function personalizeText(template: string): string {
  return template
    .replaceAll("[HER NAME]", siteConfig.herName)
    .replaceAll("[NICKNAME]", siteConfig.nickname)
    .replaceAll("[YOUR NAME]", siteConfig.yourName)
    .replaceAll("[BIRTHDAY DATE]", siteConfig.birthdayDate)
    .replaceAll("[ANNIVERSARY DATE]", siteConfig.anniversaryDate);
}

/* ==========================================================================
   SPIDER-MAN BIRTHDAY UNIVERSE — CONFIGURATION & INTERACTIVE ENGINE
   Edit SITE_CONFIG below to customize titles, backgrounds, videos, photos,
   love letter, gifts, questions, and music.
   ========================================================================== */

const SITE_CONFIG = {
  // 1) Password Gate & Music
  password: "ladduu",
  wrongPasswordMessage:"Oops! Use your brain ladduu... Hint: It's the name of the birthday girl ❤️",
  musicFile: "media/Edd_Sheeran_-_Perfect_(mp3.pm).mp3",
  musicTitle: "The song i wanna to dedicate to you ❤️ ",

  // 2) All 18 Sections & Their Individual Backgrounds
  //    Supported background types:
  //    - "video"     -> plays `src` (muted, loop, autoplay), falls back to `fallback` gradient/image
  //    - "image"     -> displays `src` photo, falls back to `fallback` gradient
  //    - "slideshow" -> crossfades through `slides` array, falls back to `fallback` gradient
  //    - "gradient"  -> uses `fallback` CSS gradient directly
  sections: [
    {
      id: 1,
      title: "Welcome",
      subtitle: "Spider-Verse Landing",
      background: {
        type: "video",
        src: "media/backgrounds/page1-video.mp4",
        fit: "cover",
        fallbackImage: "media/photos/hero-poster.jpg",
        fallbackGradient: "radial-gradient(circle at 20% 20%, rgba(230,36,41,.38), transparent 48%), radial-gradient(circle at 80% 75%, rgba(27,110,194,.38), transparent 52%), #06070c",
        overlay: "linear-gradient(115deg, rgba(6,7,12,.68) 0%, rgba(6,7,12,.22) 55%, rgba(6,7,12,.58) 100%)"
      }
    },
    {
      id: 2,
      title: "Our Beginning",
      subtitle: "Where it started",
      background: {
        type: "image",
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV8mMyhhplf44lsflBrFFFtFPN38Kn9w7T50M87HKevQ&s=10",
        fallbackGradient: "radial-gradient(circle at 75% 25%, rgba(27,110,194,.38), transparent 50%), linear-gradient(140deg, #071124 0%, #1b0b15 55%, #06070c 100%)",
        overlay: "linear-gradient(180deg, rgba(6,7,12,.76) 0%, rgba(6,7,12,.58) 50%, rgba(6,7,12,.92) 100%)"
      }
    },
    {
      id: 3,
      title: "Beautiful Memories",
      subtitle: "Live photo slideshow",
      background: {
        type: "slideshow",
        slides: [
          "media/photos/photo3.jpg",
          "media/photos/photo3.jpg",
          "media/photos/photo4.jpg",
          "media/photos/photo5.jpg",
         "media/photos/photo3.jpg",

        ],
        fallbackGradient: "radial-gradient(circle at 30% 30%, rgba(230,36,41,.34), transparent 50%), radial-gradient(circle at 75% 75%, rgba(78,168,255,.32), transparent 50%), #080912",
        overlay: "rgba(6,7,12,.74)"
      }
    },
    {
      id: 4,
      title: "Our Story in Motion",
      subtitle: "4 Memory Reels",
      background: {
        type: "image",
        src: "media/backgrounds/IMG_20260505_182023.jpg",
        fallbackGradient: "radial-gradient(circle at 50% 25%, rgba(230,36,41,.32), transparent 55%), linear-gradient(160deg, #0b0d19, #1c0913 60%, #06070c)",
        overlay: "rgba(6,7,12,.78)"
      }
    },
    {
      id: 5,
      title: "Love Letter",
      subtitle: "Sealed with a web",
      background: {
        type: "image",
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHGZMi6Ig6vClS_uYaliVWmMC3AJxJPWzu7OtvI71BUQ&s=10",
        fallbackGradient: "radial-gradient(circle at 80% 30%, rgba(230,36,41,.35), transparent 50%), linear-gradient(135deg, #1b0913 0%, #0a152a 60%, #06070c 100%)",
        overlay: "rgba(6,7,12,.76)"
      }
    },
    {
      id: 6,
      title: "Special Moments",
      subtitle: "Tap to reveal",
      background: {
        type: "image",
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHGZMi6Ig6vClS_uYaliVWmMC3AJxJPWzu7OtvI71BUQ&s=10",
        fallbackGradient: "radial-gradient(circle at 20% 70%, rgba(27,110,194,.36), transparent 52%), linear-gradient(155deg, #071226 0%, #140914 60%, #06070c 100%)",
        overlay: "rgba(6,7,12,.78)"
      }
    },
    {
      id: 7,
      title: "Photo Gallery",
      subtitle: "All our snapshots",
      background: {
        type: "gradient",
        fallbackGradient: "radial-gradient(circle at 15% 15%, rgba(230,36,41,.28), transparent 45%), radial-gradient(circle at 85% 85%, rgba(27,110,194,.32), transparent 48%), #07080f",
        overlay: "rgba(6,7,12,.68)"
      }
    },
    {
      id: 8,
      title: "Our Timeline",
      subtitle: "Chapters of us",
      background: {
        type: "image",
        src: "media/photos/photo8.jpg",
        fallbackGradient: "linear-gradient(135deg, #08152c 0%, #1d0914 55%, #06070c 100%)",
        overlay: "rgba(6,7,12,.78)"
      }
    },
    {
      id: 9,
      title: "My Favourite Things About You",
      subtitle: "Everything I adore",
      background: {
        type: "gradient",
        fallbackGradient: "radial-gradient(circle at 70% 25%, rgba(230,36,41,.34), transparent 50%), radial-gradient(circle at 20% 80%, rgba(78,168,255,.26), transparent 50%), #090912",
        overlay: "rgba(6,7,12,.65)"
      }
    },
    {
      id: 10,
      title: "Reasons Why I Love You",
      subtitle: "Infinite reasons",
      background: {
        type: "image",
        src: "media/photos/hero-poster.jpg",
        fallbackGradient: "radial-gradient(circle at 30% 25%, rgba(230,36,41,.35), transparent 52%), linear-gradient(145deg, #1a0912, #071529 70%, #06070c)",
        overlay: "rgba(6,7,12,.76)"
      }
    },
    {
      id: 11,
      title: "Birthday Wishes",
      subtitle: "Blow the candles",
      background: {
        type: "gradient",
        fallbackGradient: "radial-gradient(circle at 50% 25%, rgba(255,140,66,.22), transparent 46%), radial-gradient(circle at 80% 75%, rgba(230,36,41,.3), transparent 50%), #080912",
        overlay: "rgba(6,7,12,.68)"
      }
    },
    {
      id: 12,
      title: "Gifts and Surprises",
      subtitle: "Click to unwrap",
      background: {
        type: "image",
        src: "media/photos/photo4.jpg",
        fallbackGradient: "radial-gradient(circle at 25% 30%, rgba(27,110,194,.38), transparent 52%), radial-gradient(circle at 75% 70%, rgba(230,36,41,.34), transparent 52%), #070811",
        overlay: "rgba(6,7,12,.76)"
      }
    },
    {
      id: 13,
      title: "Cute Questions",
      subtitle: "Interactive love quiz",
      background: {
        type: "gradient",
        fallbackGradient: "radial-gradient(circle at 80% 20%, rgba(78,168,255,.32), transparent 48%), radial-gradient(circle at 20% 80%, rgba(230,36,41,.3), transparent 48%), #080a14",
        overlay: "rgba(6,7,12,.68)"
      }
    },
    {
      id: 14,
      title: "Fun Challenges",
      subtitle: "Couple missions",
      background: {
        type: "image",
        src: "media/photos/photo2.jpg",
        fallbackGradient: "linear-gradient(125deg, #1b0a17 0%, #091a36 60%, #06070c 100%)",
        overlay: "rgba(6,7,12,.76)"
      }
    },
    {
      id: 15,
      title: "Our Future Dreams",
      subtitle: "What comes next",
      background: {
        type: "gradient",
        fallbackGradient: "radial-gradient(circle at 25% 20%, rgba(78,168,255,.34), transparent 52%), radial-gradient(circle at 80% 75%, rgba(230,36,41,.26), transparent 52%), #070a14",
        overlay: "rgba(6,7,12,.66)"
      }
    },
    {
      id: 16,
      title: "Secret Message",
      subtitle: "Decode the vault",
      background: {
        type: "gradient",
        fallbackGradient: "radial-gradient(circle at 50% 45%, rgba(230,36,41,.36), transparent 48%), radial-gradient(circle at 15% 85%, rgba(27,110,194,.34), transparent 50%), #05060b",
        overlay: "rgba(6,7,12,.72)"
      }
    },
    {
      id: 17,
      title: "Special Surprise",
      subtitle: "Golden birthday pass",
      background: {
        type: "image",
        src: "media/photos/video-poster.jpg",
        fallbackGradient: "radial-gradient(circle at 50% 35%, rgba(78,168,255,.35), transparent 52%), linear-gradient(150deg, #08152b, #230a18 65%, #06070c)",
        overlay: "rgba(6,7,12,.74)"
      }
    },
    {
      id: 18,
      title: "Final Birthday Surprise",
      subtitle: "The grand finale",
      background: {
        type: "gradient",
        fallbackGradient: "radial-gradient(circle at 50% 30%, rgba(230,36,41,.42), transparent 55%), radial-gradient(circle at 50% 80%, rgba(27,110,194,.38), transparent 55%), #05060b",
        overlay: "rgba(6,7,12,.72)"
      }
    }
  ],

  // 3) Section 4: Our Story in Motion (4 Video Options)
  memoryVideos: [
    {
      id: "v1",
      tag: "VIDEO 01",
      title: "Video 1 – Our First Memory",
      description: "The clip that takes me right back to where our magic started.",
      src: "media/videos/memory1.mp4",
      poster: "media/photos/video-poster.jpg",
      isPlaceholder: false
    },
    {
      id: "v2",
      tag: "VIDEO 02",
      title: "Video 2 – Beautiful Moments",
      description: "Little laughs, candid smiles, and pure warmth caught on camera.",
      src: "media/videos/memory2.mp4",
      poster: "media/photos/photo2.jpg",
      isPlaceholder: false
    },
    {
      id: "v3",
      tag: "VIDEO 03",
      title: "Video 3 – Special Memories",
      description: "Moments I replay whenever I miss you even for a second.",
      src: "media/videos/memory3.mp4",
      poster: "media/photos/photo3.jpg",
      isPlaceholder: false
    },
    {
      id: "v4",
      tag: "VIDEO 04 • REPLACE LATER",
      title: "Video 4 – My Favourite Moments",
      description: "Placeholder ready! Drop your file as media/videos/memory4.mp4 whenever you're ready.",
      src: "media/videos/memory4.mp4",
      poster: "media/photos/hero-poster.jpg",
      isPlaceholder: true
    }
  ],

  // 4) Section 5: Love Letter (Easily Editable)
  letter: {
    body: `My dearest Ladduu,

Happy Birthday to my favourite human in every single universe!

I hope this year brings you the kind of happiness that stays with you long after the candles are blown out, the kind of laughter that makes your cheeks hurt, and dreams that unfold one by one right in front of your eyes.

Thank you for being so effortlessly wonderful. You make ordinary days feel cinematic, and even when the world feels loud, your voice is still my favourite calm.

No matter how many chapters pass, I will always choose you, cheer for you, and stand right beside you.`,
    signature: "Always & forever yours, ❤️"
  },

  // 5) Section 7: Photo Gallery (Preserves all 10 existing files in media/photos/)
  galleryPhotos: [
    { src: "media/backgrounds/IMG_20260505_182023.jpg", caption: "01 • A favourite memory together", size: "tall" },
    { src: "media/photos/photo2.jpg", caption: "02 • That unforgettable smile", size: "normal" },
    { src: "media/photos/photo3.jpg", caption: "03 • Just us being goofy & happy", size: "normal" },
    { src: "media/photos/photo4.jpg", caption: "04 • One for the forever folder", size: "wide" },
    { src: "media/photos/photo5.jpg", caption: "05 • Golden light, favourite person", size: "normal" },
    { src: "media/photos/photo6.jpg", caption: "06 • A perfect day together", size: "normal" },
    { src: "media/photos/photo7.jpg", caption: "07 • Always us against the world", size: "wide" },
    { src: "media/photos/photo8.jpg", caption: "08 • One more moment to treasure", size: "tall" },
    { src: "media/photos/hero-poster.jpg", caption: "09 • Spider-Verse Hero Frame", size: "normal" },
    { src: "media/photos/video-poster.jpg", caption: "10 • Story in Motion Poster", size: "normal" }
  ],

  // 6) Section 3: Beautiful Memories Cards
  beautifulMemories: [
    { icon: "🕸️", title: "Late-Night Conversations", text: "Talking about everything and nothing until hours felt like seconds." },
    { icon: "📸", title: "Candid Smiles", text: "Every time you laughed unexpectedly and lit up the whole room." },
    { icon: "🌙", title: "Quiet Comfort", text: "Being around you feels peaceful, effortless, and safe." },
    { icon: "🍟", title: "Food & Chaos Dates", text: "Sharing snacks, stealing fries, and turning simple plans into memories." },
    { icon: "🎶", title: "Our Soundtrack", text: "Songs that instantly remind me of you the second the first note plays." },
    { icon: "❤️", title: "Every Small Detail", text: "The tiny thoughtful things you do that make my whole day better." }
  ],

  // 7) Section 6: Special Moments (Interactive Tap-to-Reveal)
  specialMoments: [
    { title: "The First Hello", preview: "Tap to open the story", secret: "I still remember how quickly talking to you became the best part of my day." },
    { title: "The Unstoppable Laugh", preview: "Tap to open the story", secret: "That moment we laughed so hard we couldn't even explain what was funny anymore." },
    { title: "A Rainy Day Vibe", preview: "Tap to open the story", secret: "Cozy talks, warm feelings, and wishing time would slow down just a little." },
    { title: "Your Brightest Smile", preview: "Tap to open the story", secret: "One look at you smiling fixes every stressful thing in my head." },
    { title: "Our Inside Jokes", preview: "Tap to open the story", secret: "Half a word or one look, and both of us immediately lose it." },
    { title: "Right Now", preview: "Tap to open the story", secret: "Celebrating your birthday and feeling grateful I get to love you." }
  ],

  // 8) Section 8: Timeline
  timeline: [
    {
      date: "24 NOVEMBER 2022 • 7:43 PM",
      title: "The First Day I Talked to You (My Senior)",
      text: "I met you and talked to you for the very first time at 7:43 PM on 24 November 2022. You were my senior, and I still smile remembering how nervous and excited I felt—never imagining you'd become my whole favourite universe."
    },
    {
      date: "THE CHAPTERS AFTER",
      title: "From Senior to My Favourite Person",
      text: "Every conversation turned into something I waited for all day. Talking to you became effortless, warm, and the brightest part of every single week."
    },
    {
      date: "MEMORIES ALONG THE WAY",
      title: "Countless Laughs & Little Moments",
      text: "Inside jokes, endless talks, teasing, and realizing that in a world full of people, you are the one I always want beside me."
    },
    {
      date: "TODAY • HAPPY BIRTHDAY, LADDUU ❤️",
      title: "Still Choosing You Across Every Universe",
      text: "From 24 November 2022 at 7:43 PM to celebrating your birthday today—thank you for being my comfort, my happiness, and my favourite story."
    }
  ],

  // 9) Section 9: My Favourite Things About You
  favouriteThings: [
    { title: "Your Smile", text: "Warm, genuine, and capable of turning any gloomy day upside down." },
    { title: "Your Kind Heart", text: "The sweet way you care for the people lucky enough to be in your life." },
    { title: "Your Cute Drama", text: "Honestly, it makes life ten times funnier and way more entertaining." },
    { title: "Your Eyes", text: "Every emotion shines right through them—impossible not to adore." },
    { title: "Your Voice", text: "Instant calm when I'm tired, instant joy when you're excited." },
    { title: "Just Being You", text: "Unfiltered, real, radiant, and completely irreplaceable." }
  ],

  // 10) Section 10: Reasons Why I Love You
  reasons: [
    "Because your laugh instantly makes any bad day disappear.",
    "Because you notice the smallest details no one else sees.",
    "Because even doing nothing at all feels fun with you.",
    "Because you make me want to be the best version of myself.",
    "Because your hugs feel like hitting pause on the whole world.",
    "Because you are my favourite notification on any day.",
    "Because you have the sweetest heart and brightest spirit.",
    "Because life with you feels like my favourite adventure movie.",
    "Because in every universe, I would still look for you first."
  ],

  // 11) Section 11: Birthday Wishes
  wishes: [
    { icon: "✨", title: "Pure Joy", text: "May every single morning greet you with peace, excitement, and reasons to smile." },
    { icon: "🌟", title: "Big Wins", text: "May every goal you secretly chase turn into a celebration this year." },
    { icon: "🛡️", title: "Zero Stress", text: "May every worry melt away fast, and may you always feel protected and cherished." },
    { icon: "🍰", title: "Sweet Treats", text: "Endless cake, good food, spontaneous adventures, and midnight laughs." },
    { icon: "💞", title: "Unending Love", text: "May you always feel how deeply, truly, and endlessly you are loved." },
    { icon: "🕸️", title: "More Us", text: "May this new year bring us even more unforgettable chapters side by side." }
  ],

  // 12) Section 12: Gifts and Surprises (Easily add more objects here!)
  gifts: [
    {
      title: "Gift Box #1 • Unlimited Hugs",
      message: "Redeemable anytime, anywhere—no expiry date, no limit, extra warm Spider-Man grip included! 🤗❤️",
      image: ""
    },
    {
      title: "Gift Box #2 • Your Choice Date",
      message: "You pick the place, the food, and the playlist. I handle everything else! 🍕🌙",
      image: ""
    },
    {
      title: "Gift Box #3 • Midnight Snack Run",
      message: "Craving ice cream, fries, or chocolate? Tap this coupon and consider it done. 🍫✨",
      image: ""
    },
    {
      title: "Gift Box #4 • Movie Marathon",
      message: "Spider-Man (or any movie you pick!), cozy blankets, and zero interruptions. 🎬🕸️",
      image: ""
    },
    {
      title: "Gift Box #5 • Full-Day Pampering",
      message: "A whole day dedicated strictly to spoiling the birthday girl—no chores, only smiles. 👑",
      image: ""
    },
    {
      title: "Gift Box #6 • A Secret Real-Life Gift",
      message: "Check with me in person to claim your surprise wrapped specially for you! 🎁❤️",
      image: ""
    }
  ],

  // 13) Section 13: Cute Questions (Editable Sample Questions & Reactions)
  questions: [
    {
      q: "1. What was your first impression of me?",
      options: [
        "Cute & mysterious 😎",
        "A little bit chaotic 😂",
        "Someone really special ❤️",
        "Friendly neighbourhood energy 🕸️"
      ],
      reactions: [
        "Aha! I'll gladly keep the cool & mysterious title 😎",
        "Chaotic? Maybe a tiny bit… but you love it! 😂",
        "And you turned out to be the most special one to me ❤️",
        "Your Spider-Sense was working perfectly from day one! 🕸️"
      ]
    },
    {
      q: "2. Which is your favourite memory with me?",
      options: [
        "Our first long talk 💬",
        "Laughing until we couldn't breathe 😂",
        "Our favourite date together 🌙",
        "Every single random moment ✨"
      ],
      reactions: [
        "I remember every bit of that conversation like yesterday 💬",
        "My cheeks still hurt just thinking about it! 😂",
        "Let's recreate that exact vibe soon! 🌙",
        "Correct answer! The random moments are pure gold ✨"
      ]
    },
    {
      q: "3. Who loves more?",
      options: [
        "Me, obviously! 😌",
        "You, a tiny bit more ❤️",
        "It's an endless tie! 💞",
        "Let's compete forever 😂"
      ],
      reactions: [
        "Bold claim! I respectfully challenge you to prove it 😉",
        "Guilty as charged—loving you is way too easy ❤️",
        "Okay fine, 1000% tied in every universe 💞",
        "Deal! A lifetime competition of loving each other more 😂"
      ]
    },
    {
      q: "4. What is your dream destination with me?",
      options: [
        "A cozy mountain cabin 🏔️",
        "Sunset walks by the beach 🌊",
        "City lights & late-night food 🌆",
        "Anywhere as long as we're together ❤️"
      ],
      reactions: [
        "Hot chocolate, cold air, and warm hugs—booked in my heart! 🏔️",
        "Golden hour photos & ocean breeze with you = perfection 🌊",
        "Swinging through city lights Spider-Verse style! 🌆",
        "Best answer ever. Home is wherever you are ❤️"
      ]
    },
    {
      q: "5. If we could relive one day together, which day would it be?",
      options: [
        "The day we first met ✨",
        "Our happiest celebration 🥳",
        "A quiet day doing nothing ☁️",
        "Today—making a new favourite! 🎂"
      ],
      reactions: [
        "So we could fall in love with the story all over again ✨",
        "Let's top it with an even bigger celebration tonight! 🥳",
        "Nothing beats peaceful slow days with you ☁️",
        "Happy Birthday, Ladduu! Let's make today unforgettable! 🎂❤️"
      ]
    }
  ],

  // 14) Section 14: Fun Challenges
  challenges: [
    { title: "Selfie Mission 📸", text: "Take a cute birthday selfie together right now!" },
    { title: "10-Second Hug 🫂", text: "Give a full 10-second warm Spider-Man hug right now." },
    { title: "Secret Compliment 💬", text: "Say one thing you secretly adore about each other." },
    { title: "Favourite Song Dance 🎶", text: "Do a silly 15-second dance to our favourite song!" },
    { title: "Birthday Wish Whisper 🌟", text: "Whisper one bucket-list wish for this year." },
    { title: "Snack Tax 🍫", text: "Birthday girl gets first bite of any snack today!" }
  ],

  // 15) Section 15: Our Future Dreams
  futureDreams: [
    { icon: "✈️", title: "Dream Trip Together", text: "Exploring new cities, taking too many photos, and getting lost on purpose." },
    { icon: "🏡", title: "Cozy Evenings", text: "Movie nights, fairy lights, good music, and cooking something delicious together." },
    { icon: "🎆", title: "Many More Birthdays", text: "Celebrating dozens more birthdays and cheering louder for you every year." },
    { icon: "📸", title: "Memory Wall", text: "Filling entire albums with polaroids from adventures we haven't even planned yet." },
    { icon: "🌌", title: "Stargazing Night", text: "Driving away from city lights just to watch the sky and talk until sunrise." },
    { icon: "💍", title: "Always Choosing Us", text: "Growing together, laughing harder, and never letting go of our spark." }
  ],

  // 16) Section 16: Secret Message
  secretMessage: {
    title: "For Your Eyes Only, Ladduu 🕸️❤️",
    body: "Even if I had a million words, none of them would fully capture how grateful I am that you exist. You are my luckiest coincidence, my favourite story, and the brightest part of my universe. Happy Birthday, my love!"
  }
};

/* ==========================================================================
   STATE & DOM ELEMENTS
   ========================================================================== */
let currentSection = 1;
let slideshowTimer = null;
let slideshowIdx = 0;
let activeSlideFrame = "A";
let letterTimer = null;
let isLetterTyped = false;
let quizIdx = 0;
const quizAnswers = new Array(SITE_CONFIG.questions.length).fill(null);
let lightboxIdx = 0;
let musicWasPlayingBeforeVideo = false;
let vaultStep = 0;

const bgVideoAmbient = document.getElementById("bgVideoAmbient");
const bgVideo = document.getElementById("bgVideo");
const bgImage = document.getElementById("bgImage");
const bgSlideshow = document.getElementById("bgSlideshow");
const bgGradient = document.getElementById("bgGradient");
const bgOverlay = document.getElementById("bgOverlay");
const slideA = document.getElementById("slideA");
const slideB = document.getElementById("slideB");

const bgMusic = document.getElementById("bgMusic");
const musicPlayer = document.getElementById("musicPlayer");
const musicPlayBtn = document.getElementById("musicPlayBtn");
const musicStatus = document.getElementById("musicStatus");
const musicTitle = document.getElementById("musicTitle");
const musicMuteBtn = document.getElementById("musicMuteBtn");
const musicVolume = document.getElementById("musicVolume");

/* ==========================================================================
   PASSWORD GATE & INITIALIZATION
   ========================================================================== */
function initPasswordGate() {
  const form = document.getElementById("passwordForm");
  const input = document.getElementById("passwordInput");
  const hint = document.getElementById("passwordHint");
  const gate = document.getElementById("passwordScreen");
  const site = document.getElementById("site");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = input.value.trim();
    if (entered.toLowerCase() === SITE_CONFIG.password.toLowerCase()) {
      gate.classList.add("hidden");
      site.classList.remove("hidden");
      musicPlayer.classList.remove("hidden");
      triggerWebTransition();
      goToSection(1, { skipScroll: true });
      startMusicSafely();
    } else {
      hint.textContent = SITE_CONFIG.wrongPasswordMessage;
      hint.style.color = "#ff6b78";
      input.value = "";
      input.focus();
    }
  });
}

/* ==========================================================================
   1-18 NAVIGATION SYSTEM
   ========================================================================== */
function buildNavigation() {
  const navGrid = document.getElementById("navGrid");
  const quickTrack = document.getElementById("quickBarTrack");
  navGrid.innerHTML = "";
  quickTrack.innerHTML = "";

  SITE_CONFIG.sections.forEach((sec) => {
    const numStr = String(sec.id).padStart(2, "0");

    // Quick Number Button (1 to 18)
    const qBtn = document.createElement("button");
    qBtn.type = "button";
    qBtn.className = "quick-num-btn";
    qBtn.dataset.targetSection = sec.id;
    qBtn.title = `${numStr}. ${sec.title}`;
    qBtn.textContent = numStr;
    qBtn.addEventListener("click", () => goToSection(sec.id));
    quickTrack.appendChild(qBtn);

    // Drawer Chapter Card
    const cardBtn = document.createElement("button");
    cardBtn.type = "button";
    cardBtn.className = "nav-chapter-card";
    cardBtn.dataset.targetSection = sec.id;
    cardBtn.innerHTML = `
      <span class="nav-chap-num">${numStr}</span>
      <span>
        <span class="nav-chap-title">${sec.title}</span>
        <span class="nav-chap-sub">${sec.subtitle}</span>
      </span>
    `;
    cardBtn.addEventListener("click", () => {
      closeNavDrawer();
      goToSection(sec.id);
    });
    navGrid.appendChild(cardBtn);
  });

  // Top & Bottom Nav Controls
  const drawer = document.getElementById("navDrawer");
  const openBtn = document.getElementById("openNavDrawer");
  const menuBtn = document.getElementById("toggleMenuBtn");
  const closeBtn = document.getElementById("closeNavDrawer");

  const openDrawer = () => {
    drawer.classList.remove("hidden");
    openBtn.setAttribute("aria-expanded", "true");
  };

  openBtn?.addEventListener("click", openDrawer);
  menuBtn?.addEventListener("click", openDrawer);
  closeBtn?.addEventListener("click", closeNavDrawer);
  drawer?.addEventListener("click", (e) => {
    if (e.target === drawer) closeNavDrawer();
  });

  document.getElementById("brandHomeBtn")?.addEventListener("click", () => goToSection(1));
  document.getElementById("prevSectionTop")?.addEventListener("click", () => goToSection(currentSection - 1));
  document.getElementById("nextSectionTop")?.addEventListener("click", () => goToSection(currentSection + 1));
  document.getElementById("prevSectionBtn")?.addEventListener("click", () => goToSection(currentSection - 1));
  document.getElementById("nextSectionBtn")?.addEventListener("click", () => goToSection(currentSection + 1));
}

function closeNavDrawer() {
  document.getElementById("navDrawer")?.classList.add("hidden");
  document.getElementById("openNavDrawer")?.setAttribute("aria-expanded", "false");
}

function goToSection(sectionNum, options = {}) {
  const total = SITE_CONFIG.sections.length;
  const target = ((sectionNum - 1 + total) % total) + 1;
  currentSection = target;

  const secConfig = SITE_CONFIG.sections.find((s) => s.id === target);
  const numStr = String(target).padStart(2, "0");

  // Toggle active section
  document.querySelectorAll(".page-section").forEach((el) => {
    const isTarget = Number(el.dataset.section) === target;
    el.classList.toggle("active", isTarget);
  });

  // Update active nav highlights
  document.querySelectorAll("[data-target-section]").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.targetSection) === target);
  });

  // Update header & footer labels
  document.getElementById("currentNavNum").textContent = `${numStr} / ${total}`;
  document.getElementById("currentNavTitle").textContent = secConfig.title;
  document.getElementById("footerChapterIndicator").textContent = `Chapter ${numStr} of ${total} • ${secConfig.title}`;

  // Apply this section's individual background
  applySectionBackground(secConfig.background);

  // Smooth scroll to top unless skipped
  if (!options.skipScroll) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

/* ==========================================================================
   INDIVIDUAL SECTION BACKGROUND ENGINE (VIDEO / IMAGE / SLIDESHOW / GRADIENT)
   ========================================================================== */
function clearSlideshow() {
  if (slideshowTimer) {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
  }
}

function setBgImageSafe(url, targetEl, fallbackGradient) {
  const tester = new Image();
  tester.onload = () => {
    if (tester.naturalWidth > 0) {
      targetEl.style.backgroundImage = `url("${url}")`;
      targetEl.classList.add("is-visible");
    } else {
      targetEl.classList.remove("is-visible");
      bgGradient.style.background = fallbackGradient;
    }
  };
  tester.onerror = () => {
    targetEl.classList.remove("is-visible");
    bgGradient.style.background = fallbackGradient;
  };
  tester.src = url;
}

function applySectionBackground(bg) {
  clearSlideshow();
  const fallbackGrad = bg.fallbackGradient || "linear-gradient(135deg, #070912, #180a14, #06070c)";
  bgGradient.style.background = fallbackGrad;
  bgGradient.classList.add("is-visible");
  bgOverlay.style.background = bg.overlay || "rgba(6,7,12,.72)";

  // Reset layers
  bgVideoAmbient.classList.remove("is-visible");
  bgVideo.classList.remove("is-visible", "cinema-fill");
  bgImage.classList.remove("is-visible");
  bgSlideshow.classList.remove("is-visible");

  if (bg.type === "video" && bg.src) {
    const useCinemaFill = bg.fit === "cinema-fill";
    bgVideo.muted = true;
    bgVideo.classList.toggle("cinema-fill", useCinemaFill);

    if (bgVideo.dataset.currentSrc !== bg.src) {
      bgVideo.dataset.currentSrc = bg.src;
      bgVideo.src = bg.src;
      bgVideo.load();
    }
    if (useCinemaFill && bgVideoAmbient) {
      bgVideoAmbient.muted = true;
      if (bgVideoAmbient.dataset.currentSrc !== bg.src) {
        bgVideoAmbient.dataset.currentSrc = bg.src;
        bgVideoAmbient.src = bg.src;
        bgVideoAmbient.load();
      }
    } else if (bgVideoAmbient) {
      bgVideoAmbient.pause();
    }

    const startVideoLayers = () => {
      bgVideo.muted = true;
      bgVideo.classList.add("is-visible");
      bgVideo.play().catch(() => {});
      if (useCinemaFill && bgVideoAmbient) {
        bgVideoAmbient.muted = true;
        if (Math.abs((bgVideoAmbient.currentTime || 0) - (bgVideo.currentTime || 0)) > 0.5) {
          bgVideoAmbient.currentTime = bgVideo.currentTime || 0;
        }
        bgVideoAmbient.classList.add("is-visible");
        bgVideoAmbient.play().catch(() => {});
      }
    };

    bgVideo.onloadeddata = startVideoLayers;
    bgVideo.oncanplay = startVideoLayers;
    bgVideo.onerror = () => {
      bgVideo.classList.remove("is-visible");
      bgVideoAmbient?.classList.remove("is-visible");
      if (bg.fallbackImage) {
        setBgImageSafe(bg.fallbackImage, bgImage, fallbackGrad);
      }
    };
    // Trigger immediately if already loaded
    if (bgVideo.readyState >= 2) {
      startVideoLayers();
    }
  } else if (bg.type === "image" && typeof bg.src === "string" && bg.src) {
    bgVideo.pause();
    bgVideoAmbient?.pause();
    setBgImageSafe(bg.src, bgImage, fallbackGrad);
  } else if (
    (bg.type === "slideshow" || Array.isArray(bg.src)) &&
    ((Array.isArray(bg.slides) && bg.slides.length > 0) || (Array.isArray(bg.src) && bg.src.length > 0))
  ) {
    const slides = Array.isArray(bg.slides) && bg.slides.length > 0 ? bg.slides : bg.src;
    bgVideo.pause();
    bgVideoAmbient?.pause();
    bgSlideshow.classList.add("is-visible");
    slideshowIdx = 0;
    activeSlideFrame = "A";
    slideA.classList.remove("active");
    slideB.classList.remove("active");

    const showSlide = (url) => {
      const incoming = activeSlideFrame === "A" ? slideA : slideB;
      const outgoing = activeSlideFrame === "A" ? slideB : slideA;
      const img = new Image();
      img.onload = () => {
        if (img.naturalWidth > 0) {
          incoming.style.backgroundImage = `url("${url}")`;
          incoming.classList.add("active");
          outgoing.classList.remove("active");
          activeSlideFrame = activeSlideFrame === "A" ? "B" : "A";
        }
      };
      img.src = url;
    };

    showSlide(slides[0]);
    slideshowTimer = setInterval(() => {
      slideshowIdx = (slideshowIdx + 1) % slides.length;
      showSlide(slides[slideshowIdx]);
    }, 4500);
  } else {
    bgVideo.pause();
    bgVideoAmbient?.pause();
  }
}

/* ==========================================================================
   WEB TRANSITION & LANDING HERO ACTIONS
   ========================================================================== */
function triggerWebTransition() {
  const overlay = document.getElementById("webTransition");
  overlay.classList.remove("firing");
  void overlay.offsetWidth; // restart animation
  overlay.classList.add("firing");
}

function initLandingButtons() {
  document.getElementById("enterWorldBtn")?.addEventListener("click", () => {
    triggerWebTransition();
    startMusicSafely();
    setTimeout(() => goToSection(2), 260);
  });

  document.getElementById("replayMomentBtn")?.addEventListener("click", () => {
    triggerWebTransition();
    if (bgVideo && bgVideo.classList.contains("is-visible")) {
      bgVideo.currentTime = 0;
      bgVideo.play().catch(() => {});
    }
    if (bgVideoAmbient && bgVideoAmbient.classList.contains("is-visible")) {
      bgVideoAmbient.currentTime = 0;
      bgVideoAmbient.play().catch(() => {});
    }
    launchHeartBurst(26);
  });
}

/* ==========================================================================
   MUSIC SYSTEM (FLOATING PLAYER, PERSISTENT ACROSS ALL 18 SECTIONS)
   ========================================================================== */
function initMusicPlayer() {
  if (musicTitle) musicTitle.textContent = SITE_CONFIG.musicTitle;
  bgMusic.src = SITE_CONFIG.musicFile;
  bgMusic.volume = Number(musicVolume.value);
  bgMusic.load();

  musicPlayBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
      startMusicSafely();
    } else {
      bgMusic.pause();
      updateMusicUI(false, "Paused");
    }
  });

  musicVolume.addEventListener("input", () => {
    bgMusic.volume = Number(musicVolume.value);
    if (bgMusic.volume > 0 && bgMusic.muted) {
      bgMusic.muted = false;
      musicMuteBtn.textContent = "🔊";
    }
  });

  musicMuteBtn.addEventListener("click", () => {
    bgMusic.muted = !bgMusic.muted;
    musicMuteBtn.textContent = bgMusic.muted ? "🔇" : "🔊";
  });

  bgMusic.addEventListener("playing", () => {
    updateMusicUI(true, "Playing our song");
  });

  bgMusic.addEventListener("error", () => {
    updateMusicUI(false, "Audio file not found");
  });
}

function startMusicSafely() {
  if (!bgMusic) return;
  if (!bgMusic.getAttribute("src")) {
    bgMusic.src = SITE_CONFIG.musicFile;
    bgMusic.load();
  }
  bgMusic.play().then(() => {
    updateMusicUI(true, "Playing our song");
  }).catch((err) => {
    if (bgMusic.error || err?.name === "NotSupportedError") {
      updateMusicUI(false, "Audio file not found");
    } else {
      updateMusicUI(false, "Tap ▶ to play song");
    }
  });
}

function updateMusicUI(isPlaying, statusText) {
  musicPlayer.classList.toggle("playing", isPlaying);
  musicPlayBtn.textContent = isPlaying ? "⏸" : "▶";
  musicStatus.textContent = statusText;
}

/* ==========================================================================
   SECTION 4: OUR STORY IN MOTION + MODAL VIDEO PLAYER
   ========================================================================== */
function initMemoryVideos() {
  const grid = document.getElementById("motionVideoGrid");
  grid.innerHTML = "";

  SITE_CONFIG.memoryVideos.forEach((vid) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "video-option-card glass-card";
    card.innerHTML = `
      <div class="video-thumb-preview">
        <span class="video-badge">${vid.tag}</span>
        <span class="play-circle">▶</span>
        ${vid.isPlaceholder ? '<span class="video-placeholder-pill">Placeholder • Replace Later</span>' : ""}
      </div>
      <div class="video-card-body">
        <h3>${vid.title}</h3>
        <p>${vid.description}</p>
      </div>
    `;
    card.addEventListener("click", () => openVideoModal(vid));
    grid.appendChild(card);
  });

  initVideoModalControls();
}

function formatTime(sec) {
  if (!Number.isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function openVideoModal(vid) {
  const modal = document.getElementById("videoModal");
  const player = document.getElementById("modalVideoPlayer");
  const fallback = document.getElementById("videoFallbackNotice");
  const fallbackTitle = document.getElementById("videoFallbackTitle");
  const fallbackText = document.getElementById("videoFallbackText");
  const playPauseBtn = document.getElementById("vpPlayPause");

  // Pause background music cleanly while user watches memory video
  musicWasPlayingBeforeVideo = !bgMusic.paused;
  if (musicWasPlayingBeforeVideo) {
    bgMusic.pause();
    updateMusicUI(false, "Paused for video");
  }

  document.getElementById("videoModalTag").textContent = vid.tag;
  document.getElementById("videoModalTitle").textContent = vid.title;
  document.getElementById("videoModalDesc").textContent = vid.description;

  fallback.classList.add("hidden");
  player.classList.remove("hidden");
  player.poster = vid.poster || "";
  player.src = vid.src;
  player.load();

  player.onerror = () => {
    player.classList.add("hidden");
    fallback.classList.remove("hidden");
    fallbackTitle.textContent = vid.isPlaceholder
      ? "Memory 4 Placeholder Ready"
      : "Video File Needed Here";
    fallbackText.textContent = `Save a browser-compatible H.264 MP4 file at "${vid.src}" and reload to play "${vid.title}".`;
    playPauseBtn.textContent = "▶ Play";
  };

  modal.classList.remove("hidden");
  player.play().then(() => {
    playPauseBtn.textContent = "⏸ Pause";
  }).catch(() => {
    playPauseBtn.textContent = "▶ Play";
  });
}

function closeVideoModal() {
  const modal = document.getElementById("videoModal");
  const player = document.getElementById("modalVideoPlayer");
  player.pause();
  player.removeAttribute("src");
  player.load();
  modal.classList.add("hidden");

  if (musicWasPlayingBeforeVideo) {
    startMusicSafely();
    musicWasPlayingBeforeVideo = false;
  }
}

function initVideoModalControls() {
  const player = document.getElementById("modalVideoPlayer");
  const playPauseBtn = document.getElementById("vpPlayPause");
  const seek = document.getElementById("vpSeek");
  const timeEl = document.getElementById("vpTime");
  const muteBtn = document.getElementById("vpMute");
  const vol = document.getElementById("vpVolume");
  const fsBtn = document.getElementById("vpFullscreen");
  const modal = document.getElementById("videoModal");

  document.getElementById("closeVideoModal")?.addEventListener("click", closeVideoModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeVideoModal();
  });

  playPauseBtn.addEventListener("click", () => {
    if (player.paused) {
      player.play().then(() => { playPauseBtn.textContent = "⏸ Pause"; }).catch(() => {});
    } else {
      player.pause();
      playPauseBtn.textContent = "▶ Play";
    }
  });

  player.addEventListener("timeupdate", () => {
    if (player.duration) {
      seek.value = (player.currentTime / player.duration) * 100;
      timeEl.textContent = `${formatTime(player.currentTime)} / ${formatTime(player.duration)}`;
    }
  });

  player.addEventListener("ended", () => {
    playPauseBtn.textContent = "▶ Replay";
  });

  seek.addEventListener("input", () => {
    if (player.duration) {
      player.currentTime = (Number(seek.value) / 100) * player.duration;
    }
  });

  vol.addEventListener("input", () => {
    player.volume = Number(vol.value);
    if (player.volume > 0 && player.muted) {
      player.muted = false;
      muteBtn.textContent = "🔊";
    }
  });

  muteBtn.addEventListener("click", () => {
    player.muted = !player.muted;
    muteBtn.textContent = player.muted ? "🔇" : "🔊";
  });

  fsBtn.addEventListener("click", () => {
    const stage = document.querySelector(".modal-video-stage");
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (stage?.requestFullscreen) {
      stage.requestFullscreen().catch(() => {});
    } else if (player.requestFullscreen) {
      player.requestFullscreen().catch(() => {});
    }
  });
}

/* ==========================================================================
   SECTION 5: LOVE LETTER (ENVELOPE + TYPEWRITER + HEARTS)
   ========================================================================== */
function initLoveLetter() {
  const envelopeBtn = document.getElementById("envelopeBtn");
  const prompt = document.getElementById("envelopePrompt");
  const paperWrap = document.getElementById("letterPaperWrap");
  const controls = document.getElementById("letterControls");
  const typedBody = document.getElementById("letterTypedBody");
  const sigEl = document.getElementById("letterSignature");

  sigEl.textContent = SITE_CONFIG.letter.signature;

  function startTypewriter() {
    clearInterval(letterTimer);
    const fullText = SITE_CONFIG.letter.body;
    let i = 0;
    typedBody.textContent = "";
    sigEl.classList.add("hidden");
    isLetterTyped = false;

    letterTimer = setInterval(() => {
      typedBody.textContent += fullText.charAt(i);
      i += 1;
      if (i >= fullText.length) {
        clearInterval(letterTimer);
        sigEl.classList.remove("hidden");
        isLetterTyped = true;
      }
    }, 24);
  }

  function showFullLetter() {
    clearInterval(letterTimer);
    typedBody.textContent = SITE_CONFIG.letter.body;
    sigEl.classList.remove("hidden");
    isLetterTyped = true;
  }

  envelopeBtn.addEventListener("click", () => {
    const isOpening = paperWrap.classList.contains("hidden");
    envelopeBtn.classList.toggle("opened", isOpening);
    envelopeBtn.setAttribute("aria-expanded", String(isOpening));
    prompt.textContent = isOpening ? "LETTER OPENED ❤️" : "TAP TO OPEN LETTER";
    paperWrap.classList.toggle("hidden", !isOpening);
    controls.classList.toggle("hidden", !isOpening);

    if (isOpening) {
      launchHeartBurst(16);
      if (!isLetterTyped) startTypewriter();
    } else {
      clearInterval(letterTimer);
    }
  });

  document.getElementById("replayTypingBtn")?.addEventListener("click", startTypewriter);
  document.getElementById("showAllLetterBtn")?.addEventListener("click", showFullLetter);
}

/* ==========================================================================
   SECTION 7: PHOTO GALLERY & FULLSCREEN LIGHTBOX
   ========================================================================== */
function initPhotoGallery() {
  const grid = document.getElementById("photoGalleryGrid");
  grid.innerHTML = "";

  SITE_CONFIG.galleryPhotos.forEach((photo, idx) => {
    const fig = document.createElement("figure");
    fig.className = `gallery-item ${photo.size === "tall" ? "tall" : photo.size === "wide" ? "wide" : ""}`;

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption;
    img.loading = "lazy";

    const fallback = document.createElement("div");
    fallback.className = "gallery-fallback hidden";
    fallback.innerHTML = `<span>🕷️📷</span><strong>${photo.caption}</strong><small>Replace ${photo.src}</small>`;

    img.addEventListener("error", () => {
      img.classList.add("hidden");
      fallback.classList.remove("hidden");
    });

    const cap = document.createElement("figcaption");
    cap.className = "gallery-caption";
    cap.innerHTML = `<span>${String(idx + 1).padStart(2, "0")}</span><div>${photo.caption.replace(/^\d+\s*•\s*/, "")}</div>`;

    fig.appendChild(img);
    fig.appendChild(fallback);
    fig.appendChild(cap);
    fig.addEventListener("click", () => openLightbox(idx));
    grid.appendChild(fig);
  });

  document.getElementById("closeLightbox")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev")?.addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightboxNext")?.addEventListener("click", () => stepLightbox(1));
  document.getElementById("lightboxModal")?.addEventListener("click", (e) => {
    if (e.target.id === "lightboxModal") closeLightbox();
  });
}

function openLightbox(idx) {
  lightboxIdx = idx;
  renderLightboxPhoto();
  document.getElementById("lightboxModal").classList.remove("hidden");
}

function closeLightbox() {
  document.getElementById("lightboxModal").classList.add("hidden");
}

function stepLightbox(delta) {
  const total = SITE_CONFIG.galleryPhotos.length;
  lightboxIdx = (lightboxIdx + delta + total) % total;
  renderLightboxPhoto();
}

function renderLightboxPhoto() {
  const item = SITE_CONFIG.galleryPhotos[lightboxIdx];
  const img = document.getElementById("lightboxImg");
  const placeholder = document.getElementById("lightboxPlaceholder");
  const placeholderText = document.getElementById("lightboxPlaceholderText");

  img.classList.remove("hidden");
  placeholder.classList.add("hidden");
  img.src = item.src;
  img.alt = item.caption;

  img.onerror = () => {
    img.classList.add("hidden");
    placeholder.classList.remove("hidden");
    placeholderText.textContent = `Placeholder active — replace "${item.src}" with your photo to display it here.`;
  };

  document.getElementById("lightboxCounter").textContent = `${lightboxIdx + 1} / ${SITE_CONFIG.galleryPhotos.length}`;
  document.getElementById("lightboxCaption").textContent = item.caption;
}

/* ==========================================================================
   SECTIONS 3, 6, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18 BUILDERS
   ========================================================================== */
function populateDynamicSections() {
  // Section 3: Beautiful Memories
  const memGrid = document.getElementById("beautifulMemoriesGrid");
  memGrid.innerHTML = SITE_CONFIG.beautifulMemories.map((m) => `
    <article class="glass-card info-card">
      <div class="card-icon blue-glow">${m.icon}</div>
      <h3>${m.title}</h3>
      <p class="muted">${m.text}</p>
    </article>
  `).join("");

  // Section 6: Special Moments (Tap to reveal)
  const spGrid = document.getElementById("specialMomentsGrid");
  spGrid.innerHTML = "";
  SITE_CONFIG.specialMoments.forEach((m, idx) => {
    const card = document.createElement("article");
    card.className = "glass-card info-card moment-card";
    card.innerHTML = `
      <div class="card-icon red-glow">0${idx + 1}</div>
      <h3>${m.title}</h3>
      <p class="muted">${m.preview}</p>
      <div class="moment-secret hidden">${m.secret}</div>
    `;
    card.addEventListener("click", () => {
      card.querySelector(".moment-secret").classList.toggle("hidden");
    });
    spGrid.appendChild(card);
  });

  // Section 8: Timeline
  const tl = document.getElementById("timelineList");
  tl.innerHTML = SITE_CONFIG.timeline.map((t) => `
    <article class="glass-card timeline-item">
      <span class="timeline-node"></span>
      <p class="timeline-date">${t.date}</p>
      <h3>${t.title}</h3>
      <p class="muted">${t.text}</p>
    </article>
  `).join("");

  // Section 9: Favourite Things
  const favGrid = document.getElementById("favThingsGrid");
  favGrid.innerHTML = "";
  SITE_CONFIG.favouriteThings.forEach((item) => {
    const card = document.createElement("article");
    card.className = "glass-card info-card";
    card.innerHTML = `
      <h3>${item.title}</h3>
      <p class="muted">${item.text}</p>
      <button type="button" class="like-heart-btn">♡ Send Heart</button>
    `;
    const btn = card.querySelector(".like-heart-btn");
    btn.addEventListener("click", () => {
      const liked = btn.classList.toggle("liked");
      btn.textContent = liked ? "♥ Adored!" : "♡ Send Heart";
      if (liked) launchHeartBurst(8);
    });
    favGrid.appendChild(card);
  });

  // Section 10: Reasons Why I Love You
  const reasonsGrid = document.getElementById("reasonsGrid");
  reasonsGrid.innerHTML = SITE_CONFIG.reasons.map((r, i) => `
    <div class="glass-card reason-pill">
      <span class="reason-idx">${String(i + 1).padStart(2, "0")}</span>
      <p>${r}</p>
    </div>
  `).join("");
  document.getElementById("drawReasonBtn")?.addEventListener("click", () => {
    const rand = SITE_CONFIG.reasons[Math.floor(Math.random() * SITE_CONFIG.reasons.length)];
    document.getElementById("spotlightReasonText").textContent = rand;
    launchHeartBurst(10);
  });

  // Section 11: Birthday Wishes & Candles
  const candlesRow = document.getElementById("candlesRow");
  const candleStatus = document.getElementById("candleStatus");
  const relightBtn = document.getElementById("relightCandlesBtn");
  let blownCount = 0;
  const totalCandles = 5;

  candlesRow.innerHTML = "";
  for (let i = 1; i <= totalCandles; i++) {
    const cBtn = document.createElement("button");
    cBtn.type = "button";
    cBtn.className = "candle-btn";
    cBtn.innerHTML = `<span class="candle-flame"></span><span class="candle-stick"></span><span class="candle-label">Wish ${i}</span>`;
    cBtn.addEventListener("click", () => {
      if (cBtn.classList.contains("blown")) return;
      cBtn.classList.add("blown");
      blownCount += 1;
      if (blownCount === totalCandles) {
        candleStatus.textContent = "All candles blown out! May every single wish come true for you, Ladduu! 🎉❤️";
        relightBtn.classList.remove("hidden");
        launchHeartBurst(26);
      } else {
        candleStatus.textContent = `${totalCandles - blownCount} candle(s) left — keep making wishes! ✨`;
      }
    });
    candlesRow.appendChild(cBtn);
  }
  relightBtn?.addEventListener("click", () => {
    blownCount = 0;
    candlesRow.querySelectorAll(".candle-btn").forEach((c) => c.classList.remove("blown"));
    candleStatus.textContent = "Tap each glowing candle to blow it out & lock in your birthday wish! 🎂";
    relightBtn.classList.add("hidden");
  });

  document.getElementById("wishesGrid").innerHTML = SITE_CONFIG.wishes.map((w) => `
    <article class="glass-card info-card">
      <div class="card-icon red-glow">${w.icon}</div>
      <h3>${w.title}</h3>
      <p class="muted">${w.text}</p>
    </article>
  `).join("");

  // Section 12: Gifts and Surprises
  const giftsGrid = document.getElementById("giftsGrid");
  giftsGrid.innerHTML = "";
  SITE_CONFIG.gifts.forEach((gift) => {
    const card = document.createElement("article");
    card.className = "glass-card gift-card";
    card.innerHTML = `
      <button type="button" class="gift-box-btn">
        <div class="gift-box-visual">🎁</div>
        <h3>${gift.title}</h3>
        <span class="tiny muted gift-tap-hint">Tap to open surprise</span>
      </button>
      <div class="gift-reveal hidden">
        ${gift.image ? `<img src="${gift.image}" alt="${gift.title}">` : ""}
        <p>${gift.message}</p>
      </div>
    `;
    const btn = card.querySelector(".gift-box-btn");
    btn.addEventListener("click", () => {
      const opening = !card.classList.contains("opened");
      card.classList.toggle("opened", opening);
      card.querySelector(".gift-reveal").classList.toggle("hidden", !opening);
      card.querySelector(".gift-box-visual").textContent = opening ? "💝" : "🎁";
      card.querySelector(".gift-tap-hint").textContent = opening ? "Surprise unlocked!" : "Tap to open surprise";
      if (opening) launchHeartBurst(16);
    });
    giftsGrid.appendChild(card);
  });

  // Section 14: Fun Challenges
  const challengesGrid = document.getElementById("challengesGrid");
  challengesGrid.innerHTML = "";
  SITE_CONFIG.challenges.forEach((ch) => {
    const card = document.createElement("article");
    card.className = "glass-card info-card challenge-card";
    card.innerHTML = `
      <h3>${ch.title}</h3>
      <p class="muted">${ch.text}</p>
      <button type="button" class="like-heart-btn">Mark Completed ✓</button>
    `;
    const btn = card.querySelector("button");
    btn.addEventListener("click", () => {
      const done = card.classList.toggle("done");
      btn.textContent = done ? "Completed! 🎉" : "Mark Completed ✓";
      if (done) launchHeartBurst(12);
    });
    challengesGrid.appendChild(card);
  });
  document.getElementById("spinChallengeBtn")?.addEventListener("click", () => {
    const pick = SITE_CONFIG.challenges[Math.floor(Math.random() * SITE_CONFIG.challenges.length)];
    document.getElementById("activeChallengeText").textContent = `${pick.title} — ${pick.text}`;
    launchHeartBurst(10);
  });

  // Section 15: Future Dreams
  const dreamsGrid = document.getElementById("dreamsGrid");
  dreamsGrid.innerHTML = "";
  SITE_CONFIG.futureDreams.forEach((dr) => {
    const card = document.createElement("article");
    card.className = "glass-card info-card dream-card";
    card.innerHTML = `
      <div class="card-icon blue-glow">${dr.icon}</div>
      <h3>${dr.title}</h3>
      <p class="muted">${dr.text}</p>
      <button type="button" class="like-heart-btn">✦ Pin This Dream</button>
    `;
    const btn = card.querySelector("button");
    btn.addEventListener("click", () => {
      const pinned = card.classList.toggle("pinned");
      btn.textContent = pinned ? "★ Pinned to Future!" : "✦ Pin This Dream";
    });
    dreamsGrid.appendChild(card);
  });

  // Section 16: Secret Message Vault
  const vaultNodes = document.querySelectorAll(".vault-node");
  const vaultStatus = document.getElementById("vaultStatus");
  const secretBox = document.getElementById("secretMessageReveal");
  document.getElementById("secretMsgTitle").textContent = SITE_CONFIG.secretMessage.title;
  document.getElementById("secretMsgBody").textContent = SITE_CONFIG.secretMessage.body;

  vaultNodes.forEach((node) => {
    node.addEventListener("click", () => {
      const step = Number(node.dataset.step);
      if (step === vaultStep + 1) {
        node.classList.add("unlocked");
        vaultStep = step;
        if (vaultStep === 3) {
          vaultStatus.textContent = "All 3 Spider-Sense nodes activated! Message unlocked ❤️";
          secretBox.classList.remove("hidden");
          launchHeartBurst(24);
        } else {
          vaultStatus.textContent = `Node 0${step} activated! Now tap Node 0${step + 1}…`;
        }
      } else if (vaultStep < 3) {
        vaultStep = 0;
        vaultNodes.forEach((n) => n.classList.remove("unlocked"));
        vaultStatus.textContent = "Almost! Tap them in order starting with Node 01.";
      }
    });
  });

  // Section 17: Portal Golden Ticket
  document.getElementById("activatePortalBtn")?.addEventListener("click", () => {
    document.getElementById("portalReward").classList.remove("hidden");
    launchHeartBurst(22);
  });

  // Section 18: Final Birthday Surprise
  document.getElementById("finalSurpriseBtn")?.addEventListener("click", () => {
    document.getElementById("finalSurpriseReveal").classList.remove("hidden");
    document.getElementById("finalSurpriseBtn").classList.add("hidden");
    launchHeartBurst(40);
  });
  document.getElementById("celebrateAgainBtn")?.addEventListener("click", () => launchHeartBurst(36));
  document.getElementById("backToStartBtn")?.addEventListener("click", () => goToSection(1));
}

/* ==========================================================================
   SECTION 13: CUTE QUESTIONS (PREVIOUS / NEXT / REACTIONS / FINAL SURPRISE)
   ========================================================================== */
function initQuiz() {
  const qLabel = document.getElementById("quizProgressLabel");
  const qFill = document.getElementById("quizProgressFill");
  const qText = document.getElementById("quizQuestionText");
  const qOptions = document.getElementById("quizOptionsGrid");
  const qReaction = document.getElementById("quizReactionBox");
  const prevBtn = document.getElementById("quizPrevBtn");
  const nextBtn = document.getElementById("quizNextBtn");

  function renderQuiz() {
    const total = SITE_CONFIG.questions.length;
    if (quizIdx >= total) {
      qLabel.textContent = "QUIZ COMPLETED ❤️";
      qFill.style.width = "100%";
      qText.textContent = "You unlocked the Quiz Final Surprise! 🥳🕸️";
      qOptions.innerHTML = `<div class="glass-card" style="grid-column:1/-1;padding:22px"><p style="margin:0;font-size:17px">Every answer with you is my favourite answer, Ladduu! You officially win infinite hugs, endless patience, and a lifetime of adventures with me. ❤️</p></div>`;
      qReaction.classList.add("hidden");
      prevBtn.disabled = false;
      nextBtn.textContent = "Play Quiz Again ↻";
      nextBtn.disabled = false;
      launchHeartBurst(28);
      return;
    }

    const item = SITE_CONFIG.questions[quizIdx];
    const picked = quizAnswers[quizIdx];

    qLabel.textContent = `QUESTION ${quizIdx + 1} / ${total}`;
    qFill.style.width = `${((quizIdx + 1) / total) * 100}%`;
    qText.textContent = item.q;
    prevBtn.disabled = quizIdx === 0;
    nextBtn.textContent = quizIdx === total - 1 ? "Reveal Final Surprise ♥" : "Next Question →";
    nextBtn.disabled = picked === null;

    qOptions.innerHTML = "";
    item.options.forEach((optText, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `quiz-option-btn ${picked === i ? "selected" : ""}`;
      btn.textContent = optText;
      btn.addEventListener("click", () => {
        quizAnswers[quizIdx] = i;
        qOptions.querySelectorAll("button").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        qReaction.textContent = item.reactions[i];
        qReaction.classList.remove("hidden");
        nextBtn.disabled = false;
      });
      qOptions.appendChild(btn);
    });

    if (picked !== null) {
      qReaction.textContent = item.reactions[picked];
      qReaction.classList.remove("hidden");
    } else {
      qReaction.classList.add("hidden");
    }
  }

  prevBtn.addEventListener("click", () => {
    if (quizIdx > 0) {
      quizIdx -= 1;
      renderQuiz();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (quizIdx >= SITE_CONFIG.questions.length) {
      quizIdx = 0;
      quizAnswers.fill(null);
      renderQuiz();
      return;
    }
    if (quizAnswers[quizIdx] === null) return;
    quizIdx += 1;
    renderQuiz();
  });

  renderQuiz();
}

/* ==========================================================================
   FLOATING PARTICLES CANVAS & HEART BURSTS
   ========================================================================== */
function initSpiderParticles() {
  const canvas = document.getElementById("spiderParticles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const count = window.innerWidth < 700 ? 22 : 42;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.4 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -0.2 - Math.random() * 0.45,
      color: Math.random() > 0.5 ? "rgba(255, 68, 84, 0.55)" : "rgba(78, 168, 255, 0.55)"
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) p.y = canvas.height + 10;
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

function launchHeartBurst(count = 24) {
  const symbols = ["❤️", "🕷️", "💙", "✨", "♥"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.cssText = `
      position: fixed;
      z-index: 95;
      left: ${Math.random() * 96}vw;
      top: 102vh;
      font-size: ${15 + Math.random() * 20}px;
      pointer-events: none;
      transition: transform ${2.1 + Math.random() * 1.8}s cubic-bezier(.2,.8,.2,1), opacity 2.8s ease;
      opacity: 1;
    `;
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.transform = `translateY(-${112 + Math.random() * 80}vh) rotate(${Math.random() * 360}deg)`;
      el.style.opacity = "0";
    });
    setTimeout(() => el.remove(), 4200);
  }
}

/* ==========================================================================
   KEYBOARD SHORTCUTS & BOOTSTRAP
   ========================================================================== */
function initKeyboardShortcuts() {
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeNavDrawer();
      if (!document.getElementById("videoModal").classList.contains("hidden")) closeVideoModal();
      if (!document.getElementById("lightboxModal").classList.contains("hidden")) closeLightbox();
      return;
    }

    const lightboxOpen = !document.getElementById("lightboxModal").classList.contains("hidden");
    if (lightboxOpen) {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    }
  });
}

/* ==========================================================================
   LOCAL MEDIA STUDIO OVERRIDES (Uploaded via customizer.html in IndexedDB)
   ========================================================================== */
function loadCustomMediaOverrides() {
  return new Promise((resolve) => {
    if (!window.indexedDB) return resolve();
    const req = indexedDB.open("SpiderBirthdayMediaDB", 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("media")) {
        db.createObjectStore("media", { keyPath: "key" });
      }
    };
    req.onerror = () => resolve();
    req.onsuccess = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("media")) return resolve();
      const tx = db.transaction("media", "readonly");
      const getAll = tx.objectStore("media").getAll();
      getAll.onsuccess = () => {
        const items = getAll.result || [];
        items.forEach((item) => {
          if (!item || !item.blob) return;
          const objUrl = URL.createObjectURL(item.blob);

          // Section backgrounds: bg-1 .. bg-18
          if (item.key.startsWith("bg-")) {
            const secId = Number(item.key.replace("bg-", ""));
            const sec = SITE_CONFIG.sections.find((s) => s.id === secId);
            if (sec) {
              sec.background = {
                ...sec.background,
                type: item.mediaType === "video" ? "video" : "image",
                src: objUrl,
                fit: "cover"
              };
            }
          }
          // Gallery photos: gallery-0 .. gallery-9
          else if (item.key.startsWith("gallery-")) {
            const idx = Number(item.key.replace("gallery-", ""));
            if (SITE_CONFIG.galleryPhotos[idx]) {
              SITE_CONFIG.galleryPhotos[idx].src = objUrl;
            }
          }
          // Memory videos: memory-0 .. memory-3
          else if (item.key.startsWith("memory-")) {
            const idx = Number(item.key.replace("memory-", ""));
            if (SITE_CONFIG.memoryVideos[idx]) {
              SITE_CONFIG.memoryVideos[idx].src = objUrl;
              SITE_CONFIG.memoryVideos[idx].isPlaceholder = false;
            }
          }
          // Music: custom-music
          else if (item.key === "custom-music") {
            SITE_CONFIG.musicFile = objUrl;
            if (bgMusic) {
              bgMusic.src = objUrl;
              bgMusic.load();
            }
          }
        });
        resolve();
      };
      getAll.onerror = () => resolve();
    };
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  initPasswordGate();
  await loadCustomMediaOverrides();
  buildNavigation();
  initLandingButtons();
  initMusicPlayer();
  initMemoryVideos();
  initLoveLetter();
  initPhotoGallery();
  populateDynamicSections();
  initQuiz();
  initSpiderParticles();
  initKeyboardShortcuts();
  // Lockscreen stays pure dark spider-web theme (no video on lockscreen!)
});

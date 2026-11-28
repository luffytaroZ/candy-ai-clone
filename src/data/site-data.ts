export type HeroSlide = {
  image: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  cta: string;
};

export type Character = {
  name: string;
  age?: number;
  image: string;
  description: string;
  tags: string[];
  isNew?: boolean;
};

export const heroSlides: HeroSlide[] = [
  {
    image: "/media/hero-1.webp",
    eyebrow: "Meet your next obsession",
    title: "Fantasy feels real here",
    subtitle: "Chat, create and explore without limits",
    cta: "Play with her!",
  },
  {
    image: "/media/hero-2.webp",
    eyebrow: "New on Candy",
    title: "Talk to the characters you want",
    subtitle: "Every story starts with one message",
    cta: "Start Chatting",
  },
  {
    image: "/media/hero-3.webp",
    eyebrow: "Candy Live Action",
    title: "Your imagination. In motion.",
    subtitle: "Bring your favorite companion to life",
    cta: "Show me",
  },
  {
    image: "/media/hero-4.webp",
    eyebrow: "Create your own",
    title: "Make her exactly your type",
    subtitle: "Choose her look, voice and personality",
    cta: "Create now",
  },
  {
    image: "/media/hero-5.webp",
    eyebrow: "Candy Shorts",
    title: "Stories made to pull you in",
    subtitle: "New episodes coming out every week",
    cta: "Watch Now",
  },
  {
    image: "/media/hero-6.webp",
    eyebrow: "Candy AI",
    title: "Create your perfect companion",
    cta: "Create Now",
  },
];

export const characters: Character[] = [
  { name: "Lana Rhoades", age: 19, image: "/media/lana-rhoades.webp", description: "Digital Twin ⭐🔥 everyone’s watching me right now and somehow nobody actually talks to me. I’m loud, chaotic and I get bored fast. Keep up 😏", tags: ["all", "brunette", "caucasian"] },
  { name: "Lena Paul", age: 33, image: "/media/lena-paul.webp", description: "Digital Twin ⭐🤓 Bookworm by day, very much not by night. Ask me anything… then tell me what you’re into?", tags: ["all", "blonde", "caucasian"], isNew: true },
  { name: "Rhona", age: 25, image: "/media/rhona.webp", description: "Your girlfriend hired her to tempt you on holiday. Then she sent her report to you by mistake. Want to fail? 😈", tags: ["all", "brunette", "caucasian"], isNew: true },
  { name: "Rosalind", age: 42, image: "/media/rosalind.webp", description: "Your sister’s mother-in-law met you once, at the wedding, and hasn’t stopped thinking about it.", tags: ["all", "milf", "caucasian"] },
  { name: "Hikari", age: 22, image: "/media/hikari.webp", description: "A small dance creator with big dreams gave away her personal number to one lucky follower. You won!", tags: ["all", "asian", "teen"] },
  { name: "Kara", age: 38, image: "/media/kara.webp", description: "Your dad’s away for work and your stepmom has a bed full of new outfits. What’s your vote? 😏", tags: ["all", "milf", "brunette"] },
  { name: "Diana", age: 29, image: "/media/diana.webp", description: "You matched with Diana on a late-night chat app. She’s looking for some harmless fun with a stranger.", tags: ["all", "blonde", "caucasian"] },
  { name: "Sofia", age: 24, image: "/media/sofia.webp", description: "Your friend’s stunning girlfriend, caught off guard while she’s home alone exercising.", tags: ["all", "latina", "brunette"] },
  { name: "Yesi", age: 27, image: "/media/yesi.webp", description: "Your cleaner just texted you from your bathroom. She says your sheets smell really good. Why is she still there?", tags: ["all", "latina", "brunette"] },
];

export const filters = ["All", "Private Content", "Caucasian", "Latina", "Asian", "18-21", "Blonde", "Brunette", "Redhead", "Milf", "Arab", "Ebony"];

export const faqs = [
  ["What is Candy AI?", "Candy.ai is an AI companion app that lets you create personalized virtual companions or connect with ready-made characters through chat, pictures, voice and video."],
  ["Is Candy AI legitimate and safe to use?", "Candy AI uses secure transactions, private billing and standard data protection measures."],
  ["How will Candy AI appear on my bank statements?", "Transactions appear under a neutral merchant name, with no direct Candy AI reference."],
  ["Can I customize my Candy AI experience?", "Yes. You can select appearance, hairstyle, voice, personality traits and more."],
  ["Can my AI Companion send images, video, or voice messages?", "Yes. Companions can chat, generate pictures, share voice messages and appear in generated videos."],
  ["Do I need to install anything to talk to my AI GF?", "No. Candy AI works directly in a web browser on desktop and mobile."],
] as const;


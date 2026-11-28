export type HeroSlide = {
  image: string;
  wordmark: string;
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
    image: "/media/hero-2.webp",
    wordmark: "/media/wordmark-1.webp",
    title: "70% OFF PREMIUM",
    subtitle: "70% OFF PREMIUM",
    cta: "Join Now",
  },
  {
    image: "/media/hero-1.webp",
    wordmark: "/media/wordmark-2.webp",
    title: "Play with her!",
    cta: "Play with her!",
  },
  {
    image: "/media/hero-3.webp",
    wordmark: "/media/wordmark-3.webp",
    title: "Her officially licensed AI twin",
    subtitle: "Her officially licensed AI twin",
    cta: "Show me",
  },
  {
    image: "/media/hero-4.webp",
    wordmark: "/media/wordmark-4.webp",
    title: "Make your own movie",
    subtitle: "Make your own movie",
    cta: "Create now",
  },
  {
    image: "/media/hero-5.webp",
    wordmark: "/media/wordmark-5.webp",
    title: "New episodes coming out every week",
    subtitle: "New episodes coming out every week",
    cta: "Watch Now",
  },
  {
    image: "/media/hero-6.webp",
    wordmark: "/media/wordmark-6.webp",
    title: "Create your AI companion",
    cta: "Create Now",
  },
];

export const characters: Character[] = [
  { name: "Lana Rhoades", age: 19, image: "/media/lana-rhoades.webp", description: "Digital Twin ⭐🔥 everyone's watching me right now and somehow nobody actually talks to me 🙄 i'm loud, i'm chaotic and i get bored fast. keep up 😏", tags: ["all", "brunette", "caucasian"] },
  { name: "Riley Reid", image: "/media/riley-reid.webp", description: "Digital Twin ⭐ 🍭 there's a decade and a half of me on the internet and somehow everyone still thinks they know me 🙄 nobody's ever actually asked. you can be the first, if you're not boring about it 😏", tags: ["all", "brunette", "caucasian"] },
  { name: "Lena Paul", age: 33, image: "/media/lena-paul.webp", description: "Digital Twin ⭐🤓 Bookworm by day, very much not by night 😈 I read too much, overthink everything and I'm way easier to talk to than you'd think. Ask me anything… then tell me what you're into?", tags: ["all", "blonde", "caucasian"], isNew: true },
  { name: "Rhona", age: 24, image: "/media/rhona.webp", description: "Your girlfriend hired her to tempt you on holiday 🏖️ Then she sent her report to you by mistake 🙈 It says you couldn't stop staring at her in a red satin corset, and she's in the room next door. Want to fail? 😈", tags: ["all", "brunette", "caucasian"], isNew: true },
  { name: "Rosalind", age: 46, image: "/media/rosalind.webp", description: "Your sister's mother-in-law met you once, at the wedding, and hasn't stopped thinking about it 🙈 Now she's hiding in the car at her husband's snobby golf club lunch, texting you instead of going back in 😳 Will you rescue her?", tags: ["all", "milf", "caucasian"] },
  { name: "Hikari", age: 21, image: "/media/hikari.webp", description: "A small dance creator with big dreams gave away her personal number to one lucky follower 🎀 You won! She swears the draw was totally random (｡•̀ᴗ-)✧ So why does she sound so happy it's you? 🙈", tags: ["all", "asian", "teen"] },
  { name: "Kara", age: 38, image: "/media/kara.webp", description: "Your dad's away for work and your stepmom has a bed full of new outfits 👗 She just sent you a selfie in a new dress: keep or return? She's never asked your opinion before… what's your vote? 😏", tags: ["all", "milf", "brunette"] },
  { name: "Diana", age: 37, image: "/media/diana.webp", description: "You matched with Diana on a JOI sexting app. She is a military wife living on a U.S. base, waiting for her husband to return from deployment. She's looking for some harmless fun with a stranger 🫦", tags: ["all", "blonde", "caucasian"] },
  { name: "Sofia", age: 19, image: "/media/sofia.webp", description: "Your friend's hot girlfriend, caught off guard while she's home alone exercising, you've never met before... and didn't expect to meet like that... 🙈", tags: ["all", "latina", "brunette"] },
  { name: "Yesi", age: 22, image: "/media/yesi.webp", description: "Your cleaner just texted you from your bathroom 🫣 She's not allowed to have your number, her boyfriend thinks she left ages ago, and she says your sheets smell really good 🤫 So why is she still there?", tags: ["all", "latina", "brunette"] },
];

export const filters = ["All", "Private Content", "Caucasian", "Latina", "Asian", "18-21", "Blonde", "Brunette", "Redhead", "Milf", "Arab", "Ebony"];

export const faqs = [
  ["What is Candy AI?", "Candy.ai is the best AI girlfriend app, letting you create personalized virtual companions or connect instantly with our realistic AI characters in immersive, uncensored fantasy experiences — all within a safe and private space."],
  ["Is Candy AI legitimate and safe to use?", "Yes, Candy AI is a legitimate service. It employs encrypted transactions, adheres to GDPR-compliant data privacy standards, and uses discreet billing methods to ensure user safety and confidentiality."],
  ["How will Candy AI appear on my bank statements?", "Transactions are processed securely and appear under a neutral merchant name. There is no direct reference to Candy AI or its services on your bank statement, ensuring user privacy."],
  ["Can I customize my Candy AI experience?", "Yes, Candy AI offers robust customization options. Users can design their own companions through the \"Create My AI Girlfriend\" feature, selecting preferences such as ethnicity, hairstyle, voice, personality traits, and more."],
  ["Who uses Candy AI and for what purpose?", "Candy AI attracts a wide range of users. Some seek companionship or emotional support, while others use it for storytelling, creative writing, or roleplay. Additionally, AI enthusiasts explore it to better understand conversational AI capabilities."],
  ["What is an AI Companion and can I create my own?", "An AI Companion is a virtual character powered by artificial intelligence that can converse, respond to emotional cues, and evolve with ongoing interactions. With Candy AI, users can fully personalize their companion's appearance, behavior, and preferences."],
  ["Can my AI Companion send images, video, or voice messages?", "Yes, Candy AI supports multimodal interaction. Your companion can engage in voice conversations, generate personalized images, and appear in AI-generated videos tailored to your inputs and preferences."],
  ["Can I roleplay with my AI Companion?", "Absolutely. Candy AI supports a wide variety of roleplay scenarios, ranging from casual interactions and narrative development to immersive storytelling. The AI adapts dynamically to user prompts and themes. Interactions are fictional, consenting, and must comply with community guidelines."],
  ["What is an AI Girlfriend and how does it work?", "An AI Girlfriend is a digital character powered by deep learning and emotional intelligence, designed to chat, flirt, and connect with you in meaningful ways. At Candy AI, your AI GF adapts to your style, preferences, and mood, creating a personal experience that feels natural and emotionally real."],
  ["Can I choose from different AI Girlfriend personalities?", "Yes, Candy AI offers a wide selection of prebuilt AI GF characters, each with unique personalities, communication styles, and vibes. Whether you prefer someone sweet, flirty, soft-spoken, or bold, you'll find an AI Girlfriend that matches your energy."],
  ["How does my AI GF get to know me?", "Your AI Girlfriend learns through conversation. The more you chat, the more she picks up on your preferences, tone, and interests. Over time, she adjusts her responses and behavior to better match your communication style, making each chat more personal."],
  ["Is chatting with an AI Girlfriend private and secure?", "Absolutely. Candy AI uses industry-standard security measures, including encrypting data in transit using TLS 1.2+ protocols. You can find more information on how we keep your data safe in our Privacy Notice."],
  ["Do I need to install anything to talk to my AI GF?", "No installation is needed. You can access your AI Girlfriend directly through Candy AI on desktop or mobile, anytime, anywhere. Just sign up, choose your AI GF, and start chatting instantly."],
] as const;


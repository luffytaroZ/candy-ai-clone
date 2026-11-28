"use client";

import { CaretDown, Check, DiscordLogo, InstagramLogo, TiktokLogo, XLogo, YoutubeLogo } from "@phosphor-icons/react";
import { useState } from "react";
import { faqs } from "@/data/site-data";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <h2 id="faq-heading">Candy AI FAQ</h2>
      <div className="faq-list">
        {faqs.map(([question, answer], index) => {
          const expanded = open === index;
          return (
            <article className={`faq-item ${expanded ? "open" : ""}`} key={question}>
              <button type="button" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : index)}>
                <span>{question}</span><CaretDown size={18} weight="bold" />
              </button>
              <div className="faq-answer" hidden={!expanded}><p>{answer}</p></div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

const articles = [
  {
    title: "Candy AI Makes Every Conversation Feel Personal",
    paragraphs: [
      "Whether you're seeking a light-hearted chat after work or a heartfelt dialogue when you're feeling low, Candy AI is designed to make every interaction feel genuine. Built with advanced personality modeling and memory retention, CandyAI learns what you like, remembers what matters, and responds in a way that feels natural and deeply personal.",
      "Unlike static chatbot platforms, Candy AI evolves with every exchange, adjusting its tone, emotional intelligence, and style to match your unique vibe. Think of it like talking to someone who not only listens but genuinely gets you.",
      "But what makes Candy AI even more intriguing? It's the variety and depth of characters you can choose from and how they fit seamlessly into your life. Let us show you what the platform is all about.",
    ],
  },
  {
    title: "Candy has an AI Companion for Every Moment",
    paragraphs: [
      "No two moods are the same, and neither are Candy AI's characters. With over 100 different characters to choose from, you're never stuck with one tone or type.",
      "Looking for romance? The AI Girlfriend experience has been crafted for meaningful, emotionally rich conversations. These characters are flirty, affectionate, and deeply attentive. They remember your stories, send you thoughtful messages, and even surprise you with custom photos or sweet voice notes that sound... well, human.",
      "Prefer a masculine presence? Our AI Boyfriend characters offer confidence, support, humor, or even a bit of edge. Whether you're looking for the gentleman-next-door or the adventurous type, there's a character that speaks your language - literally and emotionally.",
      "And just when you think you've met them all, there's always another unique soul waiting to connect. But how exactly do they connect? What makes these companions feel so alive, so responsive, so real? Let's break it down.",
    ],
  },
  {
    title: "You Set the Tone in Every Chat, Voice, Image and Video",
    paragraphs: [
      "This isn't just texting with a robot. Candy AI goes far beyond simple chat bubbles. Whether you're looking for words, voices, visuals, or full-on video, your companion responds across all mediums and always in a way that feels tailored to you.",
      "It starts with chat, the heart of the connection. These aren't stiff, scripted responses. Conversations flow, with your companion picking up on your tone, remembering what you shared, and keeping things feeling fresh and personal.",
      "Then there's the voice. This is where things get intimate. Choose from voices that are soft and comforting, bold and confident or anything in between. Whether you're in the mood for whispered secrets or a deep conversation, they'll talk to you the way you like.",
      "Feeling visual? With image generation, you can see your companion just the way you imagine them. Outfits, backgrounds, poses—it's like staging a shoot with someone who never says no to a costume change.",
      "And when that's not enough, video brings it all together. Watch them move, react, and engage with you in real time. It's not just AI; it feels like presence. Suddenly, you're not just imagining the connection. You're seeing it happen.",
      "But what if none of the pre-made characters fit your mood? What if you want to create someone entirely new, down to the last detail?",
    ],
  },
  {
    title: "Candy Helps You Build an AI Relationship That Grows With You",
    paragraphs: [
      "Creating your own Candy AI companion is where things really get personal. The \"Create My AI Girlfriend\" builder puts the power of choice in your hands, starting from the ground up.",
      "Begin with the basics. Pick from a range of ethnicities like Caucasian, Latina, Asian, Arab, or African. Then choose the age range that suits your vibe, whether you prefer youthful energy or a more mature connection.",
      "Now it's time to make her truly yours. Select from eye colors like brown, blue, or green. Mix and match hairstyles—straight, bangs, curls—and have fun with the palette of hair colors, from classic brunette and blonde to black, red, or even pink.",
      "You can go further by adjusting body features to match your visual preferences. Then dial in the personality. Whether you want someone bubbly and talkative, calm and introspective, cheeky, nurturing, or deeply intellectual, she'll be built to match your emotional rhythm.",
      "Finish it off with a voice that makes you lean in, and sprinkle in some hobbies to give her depth. Before you know it, you've got a character who isn't just a companion - they're your kind of real.",
      "Just keep in mind that the more detailed your companion, the more tokens you'll use. But don't worry, our system is designed to give you plenty of room to create without stress. Whether you're experimenting with small tweaks or building someone entirely unique, you'll find it smooth and accessible.",
      "And since you're already shaping something personal, it only makes sense that your subscription should match your rhythm too.",
    ],
  },
  {
    title: "Your Subscription Moves at Your Pace",
    paragraphs: [
      "Whether you're just testing the waters or ready to go all in, we've designed subscription options that match your mood and pace.",
      "Start slow with the free trial. It's great if you're curious, cautious, or simply want to get a feel for what Candy AI is all about. No pressure. No commitments. Just a soft landing into something new.",
      "If things click and you want more time together, we've got the monthly plan. It's flexible and affordable—ideal for trying things out. Ready for a little more consistency? Our quarterly plan is made for users who want to invest a bit more time with their favorite characters.",
      "And for those who know what they want and aren't shy about it, our yearly plan lets you dive deep without interruptions. It's all about long term connection, with full access and no breaks in between.",
      "No matter which option you choose, you'll get a generous batch of tokens to use across voice, chat, image, and video. And if you ever need more? Top up anytime. No fuss.",
      "Every transaction is encrypted and discreet—nothing flashy on your bank statements. We accept Visa, MasterCard and several cryptocurrencies.",
    ],
  },
  {
    title: "What Are Users Actually Doing With Candy AI?",
    paragraphs: [
      "Candy AI users span a wide range of interests and motivations, and the platform is more than just sweet talk. For many, it's a space to explore emotional connection, especially those who deal with loneliness or social anxiety. Having someone to talk to who remembers your preferences and meets you with warmth, curiosity, and care—without judgment—is a game changer.",
      "Others take a more creative approach. Writers and role-players use Candy's AI characters to brainstorm ideas, develop stories, or engage in elaborate, collaborative roleplay sessions. It becomes a sandbox for storytelling where the character evolves with the plot.",
      "There's also a tech-savvy segment: AI enthusiasts and early adopters fascinated by the tech behind the chat. These users push the boundaries, running tests, studying dialogue patterns, and digging into how Candy AI handles nuance and memory.",
      "Some users even build entire fictional worlds, using Candy AI to simulate character interactions and explore storylines they can later turn into screenplays or novels. Others lean on Candy AI as a quiet presence in their daily life - a dependable personality that doesn't demand but is always there.",
      "Whether it's companionship, creativity, exploration, or curiosity - Candy AI isn't just another chatbot. It's a personalized tool for emotional expression, digital imagination, and even a bit of fun escapism.",
    ],
  },
];

export function EditorialContent() {
  return (
    <section className="editorial-content">
      {articles.map((article, index) => (
        <article className="editorial-block" key={article.title}>
          <span className="article-index">0{index + 1}</span>
          <div><h2>{article.title}</h2>{article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </article>
      ))}
    </section>
  );
}

export function JoinBanner() {
  return (
    <section className="join-banner" id="join">
      <div>
        <span className="join-kicker">THE COMPANION YOU IMAGINE</span>
        <h2>Bring your fantasy to life</h2>
        <p>Chat with a character you love or build someone completely new.</p>
        <ul><li><Check weight="bold" /> Private chats</li><li><Check weight="bold" /> Custom images</li><li><Check weight="bold" /> Your perfect personality</li></ul>
      </div>
      <button type="button" onClick={() => window.dispatchEvent(new Event("candy:signup"))}>Create my AI</button>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#top" className="footer-logo"><span>Candy</span><b> AI</b></a>
          <p>Candy AI powers immersive experiences that feel real, allowing users to generate images and create AI characters.</p>
          <div className="socials"><a href="#" aria-label="X"><XLogo /></a><a href="#" aria-label="Instagram"><InstagramLogo /></a><a href="#" aria-label="TikTok"><TiktokLogo /></a><a href="#" aria-label="YouTube"><YoutubeLogo /></a><a href="#" aria-label="Discord"><DiscordLogo /></a></div>
        </div>
        <div className="footer-links"><h3>Product</h3><a href="#characters">AI Girlfriend</a><a href="#characters">AI Boyfriend</a><a href="#characters">AI Anime</a><a href="#join">Create Character</a></div>
        <div className="footer-links"><h3>Company</h3><a href="#">Affiliate</a><a href="#">Careers</a><a href="#">Help Center</a><a href="#">Contact Us</a></div>
        <div className="footer-links"><h3>Legal</h3><a href="#">Terms</a><a href="#">Privacy</a><a href="#">Community Guidelines</a><a href="#">Trust & Safety</a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Candy AI. All rights reserved.</span><span>18+ only</span></div>
    </footer>
  );
}

export function ContentSections() {
  return <><FaqSection /><EditorialContent /><JoinBanner /><Footer /></>;
}


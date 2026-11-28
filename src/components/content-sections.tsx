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
      "Whether you’re seeking a light-hearted chat after work or a heartfelt dialogue when you’re feeling low, Candy AI is designed to make every interaction feel genuine. Built with personality modeling and memory, Candy learns what you like, remembers what matters, and responds in a natural way.",
      "Unlike a static chatbot, Candy AI changes with every exchange. It adjusts its tone, emotional intelligence, and style to match your vibe.",
    ],
  },
  {
    title: "Candy has an AI Companion for Every Moment",
    paragraphs: [
      "No two moods are the same, and neither are Candy AI’s characters. With more than 100 characters to choose from, you are never stuck with one tone or type.",
      "Looking for romance? AI Girlfriend characters are made for warm, rich conversations. Prefer a masculine presence? AI Boyfriend characters offer confidence, support, humor, or a little edge.",
    ],
  },
  {
    title: "You Set the Tone in Every Chat, Voice, Image and Video",
    paragraphs: [
      "This goes beyond simple chat bubbles. Your companion can respond with words, voices, pictures, and video in a way that feels made for you.",
      "Chat is the heart of the connection. Voice adds another layer. Image generation lets you choose outfits, backgrounds, and poses. Video brings movement and reactions into the story.",
    ],
  },
  {
    title: "Candy Helps You Build an AI Relationship That Grows With You",
    paragraphs: [
      "The character builder puts the choices in your hands. Pick appearance, age range, eyes, hair, body details, personality, voice, and hobbies.",
      "Make someone bubbly and talkative, calm and thoughtful, cheeky, caring, or deeply intellectual. The details make the companion feel like your own.",
    ],
  },
  {
    title: "Your Subscription Moves at Your Pace",
    paragraphs: [
      "Start with free access to get a feel for Candy AI. Monthly, quarterly, and yearly choices are available when you want more time with your favorite characters.",
      "Plans include tokens for voice, chat, image, and video, and you can top up when you need more.",
    ],
  },
  {
    title: "What Are Users Actually Doing With Candy AI?",
    paragraphs: [
      "People use Candy AI for companionship, creative writing, roleplay, and exploring what conversational AI can do. Writers use characters to develop stories. Others build fictional worlds and test different conversations.",
      "It is a private space for imagination, personal expression, and an easy conversation whenever you want one.",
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
      <button type="button">Create my AI</button>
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


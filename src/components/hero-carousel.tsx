"use client";

import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { heroSlides } from "@/data/site-data";

const openSignup = () => window.dispatchEvent(new Event("candy:signup"));

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % heroSlides.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = heroSlides[active];
  const previous = () => setActive((value) => (value - 1 + heroSlides.length) % heroSlides.length);
  const next = () => setActive((value) => (value + 1) % heroSlides.length);

  return (
    <section
      className="hero-carousel"
      id="top"
      aria-roledescription="carousel"
      aria-label="Featured Candy experiences"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {heroSlides.map((item, index) => (
        <div className={`hero-slide ${active === index ? "active" : ""}`} aria-hidden={active !== index} key={item.image}>
          {/* Plain img keeps the original crop rules exact at every breakpoint. */}
          <img src={item.image} alt="" className="hero-background" loading={index === 0 ? "eager" : "lazy"} />
        </div>
      ))}
      <div className="hero-scrim" />
      <div className="hero-content" aria-live="polite">
        <h2 className="sr-only">{slide.title}</h2>
        <img className="hero-wordmark" src={slide.wordmark} alt="" />
        {slide.subtitle && <p className="hero-subtitle">{slide.subtitle}</p>}
        <button className="hero-cta" type="button" onClick={openSignup}>{slide.cta}</button>
      </div>
      <button type="button" className="hero-arrow previous" aria-label="Previous banner" onClick={previous}><CaretLeft size={30} weight="bold" /></button>
      <button type="button" className="hero-arrow next" aria-label="Next banner" onClick={next}><CaretRight size={30} weight="bold" /></button>
      <div className="hero-dots">
        {heroSlides.map((item, index) => (
          <button
            type="button"
            key={item.image}
            aria-label={`Go to banner ${index + 1} of ${heroSlides.length}`}
            aria-current={active === index ? "true" : undefined}
            onClick={() => setActive(index)}
          ><span /></button>
        ))}
      </div>
    </section>
  );
}


"use client";

import {
  ChatCircleDots,
  House,
  ImageSquare,
  List,
  MagicWand,
  PlayCircle,
  PlusCircle,
  Sparkle,
  UserCircle,
} from "@phosphor-icons/react";

const primary = [
  ["Home", House],
  ["Shorts", PlayCircle],
  ["Chat", ChatCircleDots],
  ["Collection", ImageSquare],
  ["Generate Image", MagicWand],
  ["Create Character", PlusCircle],
  ["My AI", UserCircle],
] as const;

export function Navigation() {
  return (
    <>
      <aside className="desktop-nav" aria-label="Main navigation">
        <a className="brand-mark" href="#top" aria-label="Candy AI home"><span>C</span></a>
        <nav className="nav-items">
          {primary.map(([label, Icon], index) => (
            <a className={`nav-item ${index === 0 ? "active" : ""}`} href={index === 0 ? "#top" : "#characters"} key={label} aria-label={label}>
              <Icon size={22} weight={index === 0 ? "fill" : "regular"} />
              <span className="nav-tooltip">{label}</span>
            </a>
          ))}
        </nav>
        <a className="premium-nav" href="#join" aria-label="Premium"><Sparkle size={21} weight="fill" /><span>-70%</span></a>
        <button className="nav-item nav-more" type="button" aria-label="More"><List size={22} /></button>
      </aside>

      <header className="mobile-nav">
        <button className="mobile-icon" type="button" aria-label="Open menu"><List size={24} /></button>
        <a className="mobile-logo" href="#top" aria-label="Candy AI home"><span className="logo-candy">Candy</span><span className="logo-ai"> AI</span></a>
        <a className="mobile-premium" href="#join"><Sparkle size={14} weight="fill" /> -70%</a>
      </header>
    </>
  );
}


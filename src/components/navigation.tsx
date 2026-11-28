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
  X,
} from "@phosphor-icons/react";
import { useState } from "react";

const primary = [
  ["Home", House, "#top"],
  ["Shorts", PlayCircle, "https://candy.ai/candy-shorts"],
  ["Chat", ChatCircleDots, "https://candy.ai/chats"],
  ["Collection", ImageSquare, "https://candy.ai/gallery"],
  ["Generate Image", MagicWand, "https://candy.ai/generate-image/characters"],
  ["Create Character", PlusCircle, "https://candy.ai/characters/new2"],
  ["My AI", UserCircle, "https://candy.ai/characters"],
] as const;

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  return (
    <>
      <aside className="desktop-nav" aria-label="Main navigation">
        <a className="brand-mark" href="#top" aria-label="Candy AI home"><span>C</span></a>
        <nav className="nav-items">
          {primary.map(([label, Icon, href], index) => (
            <a className={`nav-item ${index === 0 ? "active" : ""}`} href={href} key={label} aria-label={label}>
              <Icon size={22} weight={index === 0 ? "fill" : "regular"} />
              <span className="nav-tooltip">{label}</span>
            </a>
          ))}
        </nav>
        <a className="premium-nav" href="#join" aria-label="Premium"><Sparkle size={21} weight="fill" /><span>-70%</span></a>
        <button className="nav-item nav-more" type="button" aria-label="More" aria-expanded={moreOpen} onClick={() => setMoreOpen((value) => !value)}><List size={22} /></button>
        {moreOpen && <div className="more-menu"><a href="https://candy.ai/legal">Legal Terms</a><a href="https://everai.zendesk.com/hc/en-us">Help Center</a><a href="https://discord.com/invite/candyai">Discord</a></div>}
      </aside>

      <header className="mobile-nav">
        <button className="mobile-icon" type="button" aria-label="Open menu" onClick={() => setMenuOpen(true)}><List size={24} /></button>
        <a className="mobile-logo" href="#top" aria-label="Candy AI home"><span className="logo-candy">Candy</span><span className="logo-ai"> AI</span></a>
        <a className="mobile-premium" href="#join"><Sparkle size={14} weight="fill" /> -70%</a>
      </header>
      {menuOpen && (
        <div className="mobile-drawer-backdrop" role="presentation" onMouseDown={() => setMenuOpen(false)}>
          <aside className="mobile-drawer" role="dialog" aria-label="Mobile navigation" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
            <div className="mobile-drawer-head"><a className="mobile-logo" href="#top"><span className="logo-candy">Candy</span><span className="logo-ai"> AI</span></a><button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}><X size={23} /></button></div>
            <nav>{primary.map(([label, Icon, href]) => <a href={href} key={label}><Icon size={21} /><span>{label}</span></a>)}</nav>
            <a className="drawer-premium" href="#join"><Sparkle weight="fill" /> Premium -70%</a>
          </aside>
        </div>
      )}
    </>
  );
}


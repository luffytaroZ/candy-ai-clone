"use client";

import { ArrowRight, Heart, LockKey, MagnifyingGlass, Sparkle, X } from "@phosphor-icons/react";
import { useEffect, useMemo, useState } from "react";
import { characters, filters } from "@/data/site-data";

const filterKeys: Record<string, string> = { "Private Content": "private" };

export function CharacterGallery() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const open = () => setModalOpen(true);
    window.addEventListener("candy:signup", open);
    return () => window.removeEventListener("candy:signup", open);
  }, []);

  const visible = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filter = filterKeys[activeFilter] ?? activeFilter.toLowerCase();
    if (filter === "private") return [];
    return characters.filter((character) => {
      const searchMatch = !normalizedQuery || `${character.name} ${character.description}`.toLowerCase().includes(normalizedQuery);
      const filterMatch = filter === "all" || (activeFilter === "18-21" ? Boolean(character.age && character.age >= 18 && character.age <= 21) : character.tags.includes(filter));
      return searchMatch && filterMatch;
    });
  }, [activeFilter, query]);

  return (
    <section className="gallery-section" id="characters">
      <div className="gallery-title-row">
        <h1><span className="pink">Explore</span> Featured Characters</h1>
        <ArrowRight size={16} aria-hidden="true" />
      </div>

      <div className="gallery-tools">
        <label className="search-box">
          <MagnifyingGlass size={20} />
          <input
            type="search"
            aria-label="Search characters"
            placeholder="Search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="tool-divider" />
        <div className="filter-pills" aria-label="Character filters">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              aria-pressed={activeFilter === filter}
              onClick={() => {
                if (filter === "Private Content") {
                  setModalOpen(true);
                  return;
                }
                setActiveFilter(filter);
              }}
              className={activeFilter === filter ? "active" : ""}
            >
              {filter === "Private Content" && <LockKey size={16} weight="fill" />}
              {filter}
            </button>
          ))}
        </div>
      </div>

      {visible.length ? (
        <div className="character-scroller">
          {visible.map((character) => (
            <article className="character-card" key={character.name} aria-label={`${character.name}, ${character.age}`}>
              <button type="button" className="character-card-action" onClick={() => setModalOpen(true)}>
                <img className="character-image" src={character.image} alt={character.name} />
                <span className="character-gradient" />
                {character.isNew && <span className="new-badge"><Sparkle size={11} weight="fill" /> NEW</span>}
                <span className="capability-badge"><Heart size={14} weight="fill" /><span>Chat & images</span></span>
                <span className="character-info">
                  <span className="character-name-row"><strong>{character.name}</strong><b>{character.age}</b></span>
                  <span className="character-description">{character.description}</span>
                </span>
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-gallery">
          <MagnifyingGlass size={28} />
          <strong>No characters found</strong>
          <span>Try another name or filter.</span>
        </div>
      )}

      {modalOpen && (
        <div className="guest-modal-backdrop" role="presentation" onMouseDown={() => setModalOpen(false)}>
          <section className="guest-modal" role="dialog" aria-modal="true" aria-labelledby="guest-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" aria-label="Close" onClick={() => setModalOpen(false)}><X size={20} /></button>
            <div className="modal-heart"><Heart size={31} weight="fill" /></div>
            <h2 id="guest-title">Meet your perfect AI</h2>
            <p>Create a free account to start chatting, make images, and build your own companion.</p>
            <a className="signup-button" href="https://candy.ai/users/sign_up">Create free account</a>
            <a className="login-button" href="https://candy.ai/users/sign_in">I already have an account</a>
          </section>
        </div>
      )}
    </section>
  );
}


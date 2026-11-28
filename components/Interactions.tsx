"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowDown, ArrowLeft, ArrowRight, Menu, Moon, Search, Send, Sun, X } from "lucide-react";
import { authorPage, categories, email, stories } from "../stories";
import StoryCard from "./StoryCard";

const links = [["About", "#about"], ["Featured", "#featured"], ["Articles", "#articles"], ["Experience", "#experience"], ["Expertise", "#expertise"]];

export function Header({ homeLink = "" }: { homeLink?: string }) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  function toggleTheme() {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(theme === "dark");
    try { localStorage.setItem("portfolio-theme", theme); } catch {}
  }

  return <header className="site-header">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="wrap header-inner">
      <a className="brand" href={homeLink || "#"} onClick={() => setOpen(false)}><span className="brand-mark" aria-hidden="true">AA</span><span>Abhijat Shekhar Azad</span></a>
      <nav id="navigation" aria-label="Main navigation" className={open ? "navigation is-open" : "navigation"} onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
        {links.map(([label, href]) => <a key={href} href={homeLink + href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="mobile-contact" href={homeLink + "#contact"} onClick={() => setOpen(false)}>Contact</a>
      </nav>
      <div className="header-actions">
        <button className="icon-button" type="button" onClick={toggleTheme} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
        <a className="header-contact" href={homeLink + "#contact"}>Contact <ArrowRight size={15} /></a>
        <button className="icon-button menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
    </div>
  </header>;
}

export function HeroActions() {
  return <MotionConfig reducedMotion="user"><motion.div className="hero-actions" initial={{ y: 5 }} animate={{ y: 0 }} transition={{ duration: 0.35 }}>
    <a href="#articles" className="button primary">Explore My Work <ArrowDown size={17} /></a>
    <a href="#contact" className="button secondary">Contact Me <ArrowRight size={17} /></a>
  </motion.div></MotionConfig>;
}

const pageSize = 6;
export function ArticleArchive() {
  const [category, setCategory] = useState("All stories");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const matched = stories.filter(story => {
    const haystack = [story.title, story.summary, story.keywords, story.category, "Navbharat Times"].join(" ").toLowerCase();
    return (category === "All stories" || story.category === category)
      && query.toLowerCase().trim().split(/\s+/).every(term => haystack.includes(term));
  });
  const count = Math.ceil(matched.length / pageSize);
  const visible = matched.slice((page - 1) * pageSize, page * pageSize);

  return <>
    <div className="archive-toolbar">
      <div className="filters" aria-label="Filter by news category">
        {["All stories", ...categories].map(item => <button key={item} type="button" className={category === item ? "filter active" : "filter"} aria-pressed={category === item} onClick={() => { setCategory(item); setPage(1); }}>{item}</button>)}
      </div>
      <label className="search-box"><Search size={18} /><span className="sr-only">Search articles</span>
        <input type="search" placeholder="Search articles" value={query} onChange={event => { setQuery(event.target.value); setPage(1); }} />
      </label>
    </div>
    <p className="result-count" role="status">{matched.length} {matched.length === 1 ? "story" : "stories"}{count > 1 ? ` · Page ${page} of ${count}` : ""}</p>
    {visible.length ? <div className="archive-grid">{visible.map(story => <StoryCard key={story.id} story={story} />)}</div> :
      <div className="empty"><p>No stories match your search.</p><button className="button secondary" type="button" onClick={() => { setQuery(""); setCategory("All stories"); setPage(1); }}>Clear filters</button></div>}
    <div className="archive-bottom">
      <a href={authorPage} className="text-link">Publisher archive <ArrowRight size={16} /></a>
      {count > 1 && <nav aria-label="Article pages" className="pagination">
        <button className="icon-button" aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)}><ArrowLeft size={17} /></button>
        {Array.from({ length: count }, (_, i) => i + 1).map(n => <button type="button" className="icon-button" key={n} aria-label={`Page ${n}`} aria-current={page === n ? "page" : undefined} onClick={() => setPage(n)}>{n}</button>)}
        <button className="icon-button" aria-label="Next page" disabled={page === count} onClick={() => setPage(page + 1)}><ArrowRight size={17} /></button>
      </nav>}
    </div>
  </>;
}

export function ContactForm() {
  const [draft, setDraft] = useState("");
  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const sender = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    setDraft(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n${name}\n${sender}`)}`);
  }
  return <form className="contact-form" onSubmit={prepareMessage} onChange={() => setDraft("")}>
    <div className="form-row">
      <label>Name<input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={100} placeholder="Your name" /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
    </div>
    <label>Subject<input name="subject" required pattern=".*\S.*" maxLength={150} placeholder="What would you like to discuss?" /></label>
    <label>Message<textarea name="message" required minLength={10} maxLength={1800} rows={5} placeholder="Tell me about your inquiry" onInput={event => event.currentTarget.setCustomValidity(event.currentTarget.value.trim().length < 10 && event.currentTarget.value.length ? "Please enter at least 10 characters." : "")} /></label>
    <button type="submit" className="button primary">Prepare email <Send size={16} /></button>
    <p role="status" className="form-feedback">{draft ? "Your draft is ready. Open it in your email app to send." : "Send your inquiry using your email app."}</p>
    {draft && <a href={draft} className="text-link">Open email draft <ArrowRight size={16} /></a>}
  </form>;
}

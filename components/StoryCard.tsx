"use client";

import Image from "next/image";
import { ArrowUpRight, Globe2 } from "lucide-react";
import type { Story } from "../stories";

export default function StoryCard({ story, large = false, compact = false }: { story: Story; large?: boolean; compact?: boolean }) {
  const formatted = new Intl.DateTimeFormat("hi-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(story.date));
  return <article lang="hi" className={`story-card ${large ? "lead-story" : ""} ${compact ? "compact-story" : ""}`}>
    <div className="story-image">
      <div className="image-fallback" aria-hidden="true"><Globe2 size={80} strokeWidth={0.55} /></div>
      {story.image && <Image src={story.image} alt="" fill onError={event => { event.currentTarget.hidden = true; }} sizes={large ? "(max-width: 760px) 100vw, 55vw" : compact ? "(max-width: 500px) 32vw, 160px" : "(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"} />}
    </div>
    <div className="story-body">
      <p className="eyebrow">{story.category}</p>
      <h3>{story.title}</h3>
      <p className="story-meta">नवभारत टाइम्स <span>·</span> <time dateTime={story.date}>{story.credit === "Authored" ? "अपडेट: " : ""}{formatted}</time> <span>·</span> {story.credit === "Authored" ? "लेखक" : "संकलन"}</p>
      <p className="story-summary">{story.summary}</p>
      <a className="text-link" href={story.url} aria-label={`मूल लेख पढ़ें: ${story.title}`}>मूल लेख पढ़ें <ArrowUpRight size={15} /></a>
    </div>
  </article>;
}

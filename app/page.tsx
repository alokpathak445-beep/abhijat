import Image from "next/image";
import { ArrowRight, ArrowUp, ArrowUpRight, BookOpen, FileSearch, Globe2, Linkedin, Mail, MapPin, Mic, Newspaper, Radio, ScanSearch, ShieldCheck } from "lucide-react";
import { ArticleArchive, ContactForm, Header, HeroActions } from "../components/Interactions";
import StoryCard from "../components/StoryCard";
import { authorPage, email, linkedin, stories } from "../stories";

const expertise = [
  { title: "International News Reporting", text: "Coverage of major developments across borders and their implications for India.", icon: Globe2 },
  { title: "Geopolitical Analysis", text: "Analysis of global diplomacy, security partnerships and defence policy.", icon: ShieldCheck },
  { title: "Breaking News Coverage", text: "Timely reporting with clear attribution and context as events unfold.", icon: Radio },
  { title: "News Research & Fact-Checking", text: "Cross-checking claims, tracing sources and verifying details before publication.", icon: ScanSearch },
  { title: "SEO News Writing", text: "Search-friendly headlines and story structure that preserve editorial clarity.", icon: Newspaper },
  { title: "Digital Journalism", text: "Online reporting, explainers and interviews tailored to digital audiences.", icon: Mic },
  { title: "Editorial Research", text: "Background research that connects new developments with their history and policy context.", icon: FileSearch },
];

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abhijat Shekhar Azad",
  jobTitle: "International Affairs and Defence Journalist",
  worksFor: { "@type": "Organization", name: "The Times Group" },
  workLocation: { "@type": "Place", name: "Noida, Uttar Pradesh, India" },
  sameAs: [linkedin, authorPage],
};

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    <Header />
    <main id="main">
      <section className="hero section" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="live-dot" /> International Affairs &amp; Defence Journalist</p>
            <h1 id="hero-title">Abhijat Shekhar <em>Azad</em></h1>
            <p className="hero-tagline">Reporting beyond borders.</p>
            <p className="hero-description">I cover global affairs, geopolitics and defence for The Times Group, tracing what international developments mean for India and the wider world.</p>
            <HeroActions />
            <div className="hero-meta"><span><MapPin size={16} /> Noida, Uttar Pradesh, India</span><span><BookOpen size={16} /> 15+ years in journalism</span></div>
          </div>
          <figure className="portrait">
            <div className="portrait-image"><Image src="/abhijat-azad.jpg" fill sizes="(max-width: 760px) 92vw, (max-width: 1150px) 40vw, 450px" preload alt="Portrait of Abhijat Shekhar Azad" /></div>
            <figcaption><span>Abhijat Shekhar Azad</span><span>The Times Group</span></figcaption>
          </figure>
        </div>
      </section>

      <section id="featured" className="section section-muted" aria-labelledby="featured-title">
        <div className="wrap">
          <div className="section-top"><div><p className="eyebrow">Selected reporting</p><h2 id="featured-title">Featured stories</h2></div><a className="text-link" href="/articles">Browse all stories <ArrowRight size={17} /></a></div>
          <div className="featured-grid">
            <StoryCard story={stories[0]} large />
            <div className="featured-side">{[stories[6], stories[2], stories[7]].map(story => <StoryCard key={story.id} story={story} compact />)}</div>
          </div>
        </div>
      </section>

      <section id="about" className="section" aria-labelledby="about-title">
        <div className="wrap split">
          <div><p className="eyebrow">About</p><h2 id="about-title">A global beat.<br />An Indian lens.</h2></div>
          <div className="prose">
            <p>I’m an international affairs and defence journalist with The Times Group and an assistant news editor at Navbharat Times Online. Over 15 years in journalism, I’ve covered elections, armed conflicts and diplomatic shifts for television and digital audiences.</p>
            <p>My reporting focuses on global diplomacy, defence strategy and how shifts in world politics affect India. My editorial approach puts accuracy, clear attribution and context first.</p>
            <a href={authorPage} className="text-link">Navbharat Times author profile <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section id="articles" className="section section-muted" aria-labelledby="articles-title">
        <div className="wrap">
          <p className="eyebrow">Published work</p><h2 id="articles-title">Article archive</h2>
          <p className="section-description">Reporting and curated coverage from Navbharat Times. The original stories are published in Hindi.</p>
          <ArticleArchive />
        </div>
      </section>

      <section id="experience" className="section" aria-labelledby="experience-title">
        <div className="wrap split">
          <div><p className="eyebrow">Career</p><h2 id="experience-title">Experience</h2><p className="section-description">15+ years across television and digital journalism.</p></div>
          <div className="timeline">
            <div><p className="eyebrow">Present</p><h3>Navbharat Times Online · The Times Group</h3><p>Assistant News Editor covering international affairs and defence.</p></div>
            <div><p className="eyebrow">Earlier roles</p><h3>Zee Media and Samachar Plus</h3><p>Worked across newsrooms before joining Navbharat Times Online.</p></div>
            <div><p className="eyebrow">2009</p><h3>Began a career in journalism</h3><p>Built experience in field reporting.</p></div>
            <div><p className="eyebrow">Education</p><h3>Undergraduate studies in English journalism</h3><p>As listed in the Navbharat Times author profile.</p></div>
            <div><p className="eyebrow">Selected coverage</p><h3>US elections and international conflicts</h3><p>Coverage includes US presidential elections, the Russia–Ukraine war and the Israel–Hamas war.</p><a className="text-link" href={authorPage}>Source profile <ArrowUpRight size={15} /></a></div>
            <div><p className="eyebrow">Interview</p><h3>India’s maritime strategy with Vice Admiral Pradeep Chauhan</h3><p>A Navbharat Times interview on the Indo-Pacific and India’s naval priorities.</p><a className="text-link" href="https://www.youtube.com/watch?v=6x2zPGVgV1E">Watch the interview <ArrowUpRight size={15} /></a></div>
          </div>
        </div>
      </section>

      <section id="expertise" className="section section-muted" aria-labelledby="expertise-title">
        <div className="wrap"><p className="eyebrow">Reporting and editorial skills</p><h2 id="expertise-title">Expertise</h2>
          <div className="expertise-grid">{expertise.map(({ title, text, icon: Icon }) => <article key={title}><Icon size={23} strokeWidth={1.65} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section id="contact" className="section" aria-labelledby="contact-title">
        <div className="wrap split contact-layout">
          <div><p className="eyebrow">Contact</p><h2 id="contact-title">Let’s talk.</h2>
            <p className="section-description">Get in touch for editorial collaborations, reporting commissions or media interview requests.</p>
            <div className="contact-links"><a href={`mailto:${email}`}><Mail size={18} />{email}<ArrowUpRight size={15} /></a><a href={linkedin}><Linkedin size={18} /> LinkedIn <ArrowUpRight size={15} /></a></div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
    <footer><div className="wrap footer-inner"><span>© {new Date().getFullYear()} Abhijat Shekhar Azad</span><a className="text-link" href="#">Back to top <ArrowUp size={15} /></a></div></footer>
  </>;
}

import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { ArticleArchive, Header } from "../../components/Interactions";

export const metadata: Metadata = {
  title: "Article Archive",
  description: "Browse reporting and curated coverage by Abhijat Shekhar Azad at Navbharat Times by topic or keyword.",
};

export default function ArticlesPage() {
  return <>
    <Header homeLink="/" />
    <main id="main" className="section section-muted">
      <div className="wrap">
        <a className="text-link archive-return" href="/"><ArrowLeft size={16} /> Back to portfolio</a>
        <p className="eyebrow">Published work</p>
        <h1 className="page-title">Article archive</h1>
        <p className="section-description">Reporting and curated coverage from Navbharat Times. The original stories are published in Hindi.</p>
        <ArticleArchive />
      </div>
    </main>
  </>;
}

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
    <main id="main" lang="hi" className="section section-muted">
      <div className="wrap">
        <a className="text-link archive-return" href="/"><ArrowLeft size={16} /> पोर्टफोलियो पर लौटें</a>
        <p className="eyebrow">प्रकाशित लेख</p>
        <h1 className="page-title">लेख संग्रह</h1>
        <p className="section-description">नवभारत टाइम्स में प्रकाशित रिपोर्ट और संकलित खबरें।</p>
        <ArticleArchive />
      </div>
    </main>
  </>;
}

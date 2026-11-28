import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./styles.css";

const description = "Abhijat Shekhar Azad is an international affairs and defence journalist with The Times Group. Explore his reporting and analysis from Navbharat Times.";

export const metadata: Metadata = {
  title: { default: "Abhijat Shekhar Azad | International Affairs & Defence Journalist", template: "%s | Abhijat Shekhar Azad" },
  description,
  openGraph: { type: "website", title: "Abhijat Shekhar Azad", description, locale: "en_IN" },
};

const theme = `try {
  const saved = localStorage.getItem("portfolio-theme");
  document.documentElement.dataset.theme = saved === "light" || saved === "dark"
    ? saved
    : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
} catch {}`;

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: theme }} /></head>
    <body>{children}</body>
  </html>;
}

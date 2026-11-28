# Abhijat Shekhar Azad · Journalism Portfolio

A Next.js App Router portfolio with TypeScript, Tailwind CSS, Framer Motion and Lucide. The site has a homepage and a dedicated article archive at `/articles`.

## Run locally

Use Node.js 20.9 or later.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` to generate the deployable static site in `out/`. Serve `out/` with a static host that supports clean URLs.

## Update content

- Update publisher links, dates, categories, image URLs and display credits in `stories.ts`. The archive uses Hindi headlines and summaries, Hindi and English search terms and links to the Hindi originals. Authored and curated are the publisher’s credit types.
- Update the biography, career details and featured story selection in `app/page.tsx`. The lead story displays the update date because the linked publisher page labels it that way.
- The contact form validates input and prepares an email draft. The visitor sends it using their email application. No mail provider account or server is needed.
- Add an approved X profile, certifications and awards when supplied.

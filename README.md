<div align="center">
  <img src="banner.svg" alt="Pine Hills Institute of Nursing" width="100%"/>

# Pine Hills Institute of Nursing

**Official website for Pine Hills Institute of Nursing & Allied Health Sciences, Abbottabad — KMU affiliated programs, admissions and campus life.**

![Next.js](https://img.shields.io/badge/Next.js_16-black?style=for-the-badge&logo=next.js&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white) ![License](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge) [![Live Demo](https://img.shields.io/badge/LIVE_DEMO-22c55e?style=for-the-badge&logo=vercel&logoColor=white)](https://pinehills-nursing-site.vercel.app)
</div>

---

## About

A full-featured education platform: program catalogues (BS Nursing, Post-RN BSN, CNA and more), an online admissions portal, careers board, campus news with CMS, photo gallery and a protected admin dashboard for content management.

## Features

- Program catalogue with detailed pages for BS Nursing, Post-RN BSN, CNA and more
- Online admissions portal with application form and status tracking
- Careers board with job listings and applications
- Campus news with article pages and rich content
- Photo gallery with categorized albums
- Protected CMS dashboard for news, gallery, leadership, careers and applications
- Contact and messaging system wired to the CMS inbox
- SEO-ready: generated sitemap, robots and metadata

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router) + React 19 |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS + shadcn/ui |
| **Database** | Prisma ORM |
| **Animations** | Framer Motion + reveal components |
| **Auth** | Session-based CMS authentication |

## Live Demo

The production deployment is available here: **[Live Demo](https://pinehills-nursing-site.vercel.app)**

## Getting Started

```bash
# install dependencies
bun install   # or: npm install

# run the dev server
bun run dev   # or: npm run dev

# build for production
npm run build
```

### Environment Variables

Create a `.env` file in the project root:

```bash
DATABASE_URL="your-database-connection-string"
```

Then push the schema:

```bash
npm run db:push
```

## Project Structure

```
src/
  app/          # App Router pages and API routes
  components/   # UI components (shadcn/ui based)
  lib/          # helpers, db client, utilities
prisma/         # database schema
public/         # static assets
```

## License

Released under the [MIT License](./LICENSE).

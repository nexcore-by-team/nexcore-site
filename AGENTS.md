# Project Architecture & AI Agent Rules

## Tech Stack
- Framework: Next.js 15+ (App Router).
- Language: TypeScript (strict: true). Explicit types required; any and @ts-ignore are strictly forbidden.
- Styling: Tailwind CSS + shadcn/ui + @tailwindcss/typography. CSS Modules (*.module.css) are allowed ONLY for complex custom animations or keyframe effects.
- Content: Local MDX files (parsed via Velite / next-mdx-remote) with Zod frontmatter validation.
- Forms & Backend: react-hook-form + zod + Next.js Server Actions.
- Icons: lucide-react only.

## Next.js & React Rules (CRITICAL)
- Server Components by default: Never add "use client" unless the component strictly requires React hooks (useState, useEffect), browser APIs, or event listeners (onClick, onChange).
- Leaf-node interactivity: Keep "use client" pushed down to the smallest interactive component (e.g., a button or form), keeping parent sections and pages as Server Components.
- No hardcoded content: Never hardcode blog posts, case studies, or long marketing lists inside .tsx files. Store them in content/blog/*.mdx, content/cases/*.mdx, or typed config files in src/config/.
- Images: Always use next/image with explicit width and height (or fill inside a sized container) and meaningful alt text to prevent CLS.

## Directory Structure
- src/app/ — App Router pages, layouts, sitemap.ts, robots.ts. Keep page files thin; compose sections from src/components/sections/.
- src/components/ui/ — Reusable shadcn/ui primitives. Do not modify business logic here.
- src/components/sections/ — Page-specific blocks (Hero, Pricing, CaseGrid, FaqSection).
- src/components/shared/ — Header, Footer, LeadModal, Analytics wrappers.
- src/actions/ — Server Actions (submit-lead.ts) with Zod validation.
- src/lib/ — Utilities, MDX loaders, JSON-LD schema generators, Telegram API helpers.
- src/schemas/ — Shared Zod schemas for forms and MDX content.
- content/ — Markdown/MDX files for blog and cases.

## Styling & UI Rules
- Use semantic CSS variables from globals.css (bg-background, text-foreground, bg-primary, etc.) instead of hardcoded hex colors (#ffffff, #000000).
- Use cn() helper from @/lib/utils for conditional Tailwind classes.
- Ensure mobile-first responsive design (sm:, md:, lg:).
- Use prose classes from @tailwindcss/typography for rendering MDX articles and case studies.

## SEO & Performance
- Every page and dynamic route ([slug]) MUST export generateMetadata with title, description, alternates.canonical, and OpenGraph tags.
- Maintain strict heading hierarchy: exactly ONE <h1> per page, followed by <h2> and <h3> without skipping levels.
- Include JSON-LD structured data (Service, Article, BreadcrumbList, FAQPage) on relevant pages.

## Forms & Security
- Validate all form inputs on BOTH client and server using the exact same Zod schema from src/schemas/.
- Never expose API keys, Telegram bot tokens, or chat IDs to the client (NEXT_PUBLIC_ is forbidden for secrets).
- Handle loading, validation error, and success states explicitly in UI forms.

## Code Quality
- Keep components under 150 lines. Split large sections into smaller subcomponents.
- Before finishing any task, ensure there are no TypeScript errors (tsc --noEmit) or ESLint warnings.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

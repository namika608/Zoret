# Architecture

## Current stack

- TanStack Start for full-stack React routing and server handlers.
- React 19 and TypeScript.
- Vite build tooling.
- TanStack Router and TanStack Query.
- Tailwind CSS and Radix/shadcn-style UI components.
- AI SDK packages for chat transport and tool calling.
- Supabase client/auth integration.
- Drizzle ORM packages and schema location.
- Vitest and Testing Library for tests.

## Main source layout

| Path | Responsibility |
|---|---|
| `src/routes/` | Route-level pages and API handlers |
| `src/components/xr/` | ZORET product shell, chat, market panels, feeds and UI primitives |
| `src/components/ui/` | Reusable UI components |
| `src/lib/data/` | Data provider abstraction, types and demo provider |
| `src/lib/live/` | Live market provider adapters, normalization, caching and AI tools |
| `src/lib/ai.server/` | Server-side AI response integration |
| `src/integrations/supabase/` | Supabase clients, auth middleware and generated types |
| `drizzle/` | Database schema/migrations |
| `src/test/` | Automated tests |

## Request flow

1. The browser renders a TanStack route and queries the app's data layer.
2. Data layer functions select the configured provider for a data domain.
3. Live provider adapters make server-side HTTP requests, normalize responses, and apply cache/freshness/error handling.
4. The chat UI posts conversation messages to `/api/chat`.
5. The server validates the request, builds a market context, and invokes the configured AI gateway with server-side market tools.
6. Tool results should be attributed by provider and fetch time; unavailable or stale results should be stated rather than guessed.

## Current architecture caveats

- The project includes both demo and live provider layers. A panel must be traced to its actual provider before being called live.
- The chat conversation component says messages are temporary and are cleared when the page is left; persistent conversation storage is not evidenced.
- The Drizzle schema file inspected during this audit is intentionally blank.
- Environment variables and provider credentials must remain server-side.
- This document describes the audited source layout; it will be updated when the full source is mirrored and tested in this repository.

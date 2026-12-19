---
name: supabase-development
description: Supabase PostgreSQL, versioned migrations, Auth sessions, and typed queries.
---
# Supabase Development
- Put all schema changes in `supabase/migrations/` and keep `DATABASE.md` and `src/types/database.ts` in sync.
- Use SSR cookie-based auth (`@supabase/ssr`) for server components and route handlers.
- Never import `SUPABASE_SERVICE_ROLE_KEY` in client-bundled files.

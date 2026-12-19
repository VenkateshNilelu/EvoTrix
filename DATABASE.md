# EVOTRIX — Database Design (Planned for Phase 5)

## Tables
| Table | Purpose | Public Access | Admin Access |
|---|---|---|---|
| `profiles` | User display metadata linked to `auth.users` | None | Read/Update own |
| `user_roles` | Role assignment (`admin`, `editor`) | None | Server/Admin read |
| `services` | 8 core agency services & capabilities | Read published | Full CRUD |
| `portfolio_projects` | Case studies (sample-flagged when demo) | Read published | Full CRUD |
| `enquiries` | Contact & quote submissions | Insert only (via server) | Read/Update status |
| `testimonials` | Client quotes (empty/sample-flagged initially) | Read published | Full CRUD |
| `faqs` | Homepage & service FAQs | Read published | Full CRUD |
| `site_settings` | Contact info, social links, tagline | Read public keys | Update |

## Conventions
- `uuid` primary keys (`gen_random_uuid()`), `created_at` & `updated_at` (`timestamptz` with trigger).
- Foreign keys with explicit `ON DELETE` rules; indexes on `slug`, `status`, and `created_at`.
- All schema changes live in `supabase/migrations/` and regenerate `src/types/database.ts`.

---
name: database-security
description: Row Level Security (RLS), role-based authorization, and public endpoint abuse protection.
---
# Database Security
- Enable RLS on every table; explicitly define `SELECT`, `INSERT`, `UPDATE`, `DELETE` policies.
- Verify user session and `admin` role server-side on every protected operation.
- Rate-limit public `POST` endpoints (e.g., `/api/enquiries`) and sanitize error output.

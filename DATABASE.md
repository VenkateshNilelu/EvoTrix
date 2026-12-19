# EVOTRIX — Database Design (Digital Design Store)

## Tables (`supabase/migrations/202612190002_design_store.sql`)
- `products`: Digital design products (`slug`, `title`, `category`, `description`, `preview_urls`, `published`).
- `product_formats`: Per-format pricing & private storage path (`product_id`, `format` in `PNG|JPG|CDR|AI|EPS|SVG|BUNDLE`, `price_inr`, `storage_path`).
- `offers`: Storewide/product discounts & coupon codes (`code`, `title`, `discount_percent`, `active`, `expires_at`).
- `orders`: Customer purchases (`user_id`, `product_id`, `format`, `custom_request_id`, `base_amount`, `payable_amount`, `status`, `utr`, `paid_at`). Partial unique index on `payable_amount` where `status = 'pending'` prevents UPI collisions.
- `custom_requests`: Product customisation briefs (`user_id`, `product_id`, `notes`, `status`, `quoted_amount`, `deliverable_path`).

## Storage Buckets
- `product-previews` (Public read, Admin write): Product showcase images.
- `design-files` (Private — NO public access): Paid source files (`PNG`, `JPG`, `CDR`, `AI`, `EPS`, `SVG`) and customised deliverables, served only via server-verified 60s signed URLs.

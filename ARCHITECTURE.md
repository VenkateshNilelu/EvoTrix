# EVOTRIX — Digital Design Store Architecture

## Overview
EVOTRIX is a digital design e-commerce platform where a graphic designer (Admin) sells digital assets (logos, flexes/banners, 3D designs) in `PNG`, `JPG`, `CDR`, `AI`, `EPS`, and `SVG` formats, plus custom design modifications.

## Core Flows
1. **Storefront (`/`, `/shop`, `/products/[slug]`)**: Customers browse products, view preview images, select a file format (`PNG`, `JPG`, `CDR`, `AI`, `EPS`, `SVG`, or `BUNDLE`), apply active offers, and click **Buy Now**.
2. **AuraPay UPI Checkout (`/checkout/[orderId]`)**: Allocates a unique micro-paise INR amount (`payable_amount`), renders an NPCI-compliant UPI QR & 1-tap mobile intent links, and verifies payment via UTR/admin approval (or Gmail IMAP bank alert).
3. **Zero-Bypass Downloads (`/orders`, `GET /api/orders/[orderId]/download`)**: Paid source files live in a private Supabase Storage bucket (`design-files`). Downloads require an authenticated session, matching `user_id`, and `status = 'paid'` before issuing a 60-second signed URL.
4. **Customisation Requests**: Customers submit a customisation brief on `/products/[slug]`. Admin accepts, sets a custom fee (sending a payment request), and uploads the final customised file after payment.

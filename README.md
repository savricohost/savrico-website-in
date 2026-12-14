# SAVRICO Industrial Marketplace — starter implementation

This is a production-oriented foundation for the agreed SAVRICO marketplace model: multi-supplier + SAVRICO-owned catalogue, India + international buyers, RFQ-first purchasing.

## Included in this starter
- PostgreSQL database via Docker Compose and Prisma ORM (real persistent database; no in-memory mock database).
- Buyer and supplier registration. New accounts start as `PENDING`.
- Administrator approval/rejection endpoints. Pending users cannot sign in; only approved buyers can create RFQs and approved suppliers can create listings.
- Product catalogue API, supplier-owned product records, admin-created active products, and search across name, manufacturer, part number and SKU.
- RFQ draft creation and explicit submission, persisted with line items and a generated reference.
- Next.js starter pages for registration, login, catalogue search and RFQ submission.

## Run locally
Requirements: Node.js 20+, npm 10+, Docker Desktop or Docker Engine.

1. Copy `.env.example` to `.env` in the repository root. Replace `JWT_SECRET` with a long random secret before any shared deployment.
2. Start PostgreSQL: `docker compose up -d postgres`
3. Install dependencies: `npm install`
4. Generate Prisma client: `npm --workspace apps/api run prisma:generate`
5. Create/apply local schema: `npm --workspace apps/api run prisma:migrate -- --name init`
6. Start API: `npm run dev:api`
7. In another terminal start web: `npm run dev:web`
8. Open `http://localhost:3000` (API at `http://localhost:4000/api`).

For local bootstrap, set `ADMIN_EMAIL` and a strong `ADMIN_PASSWORD` in `.env`, then run `npm --workspace apps/api run prisma:seed` after migrations. The seed creates industrial categories and (if both variables are present) the first approved administrator. Remove bootstrap credentials from deployment configuration after provisioning. Do not expose a public admin-registration route.

## Key API routes
- `POST /api/auth/register` — buyer or supplier registration
- `POST /api/auth/login` — returns JWT for approved accounts
- `GET /api/products?q=...&category=...` — active product search
- `POST /api/products` — authenticated approved supplier product submission (saved as DRAFT); admin-created products are ACTIVE
- `PATCH /api/products/:id` — owner or admin product update
- `GET /api/admin/pending-users` — admin queue
- `GET /api/admin/pending-products` and `POST /api/admin/products/:id/approve` — product moderation
- `POST /api/admin/users/:id/approve` and `/reject` — admin decision
- `GET /api/rfqs` — buyer's RFQs; admin sees all
- `POST /api/rfqs` — create RFQ draft with line items
- `POST /api/rfqs/:id/submit` — submit draft

Authenticated routes require `Authorization: Bearer <token>`.

## Important before production
This is a functional foundation, not a completed audited commerce platform. Before public launch, add: secure HttpOnly cookie sessions/refresh-token rotation and CSRF protection; rate limiting and bot protection; email verification and password reset; MFA for admins; admin UI and audit log; supplier document/KYC review; product approval/moderation; supplier quotation responses and buyer comparison; file upload malware scanning; pagination; PostgreSQL full-text/trigram or dedicated search; automated tests; observability; backups and restore drills; secrets manager; TLS; deployment pipelines; privacy, GST, tax, customs and consumer/business terms review.

The starter login page stores the JWT in browser localStorage for demonstration. Replace with secure HttpOnly cookies before production. No payment gateway, live inventory feed, shipping provider, email/SMS service, supplier verification service, or production cloud account is connected.

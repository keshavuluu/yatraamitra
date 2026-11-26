# YatraaMitra — Full-stack starter

A starter foundation for the YatraaMitra travel agency website, built with Next.js, TypeScript, Tailwind CSS, PostgreSQL and Prisma.

## Included in this first version

- Responsive public homepage and company contact information
- Holiday package listing with sample content clearly labelled
- Customer enquiry form backed by a PostgreSQL API route
- Prisma database schema for users, agents, enquiries, packages, destinations, company settings and audit logs
- Basic agent and admin landing pages (not yet protected by authentication)

**Important:** Agent/admin pages are scaffolding only. Do not expose this starter publicly as a production B2B system until authentication, server-side authorization, rate limiting, spam protection, upload security and security testing have been implemented.

## Requirements

- Node.js LTS
- npm
- PostgreSQL
- Git (recommended)

## Windows PowerShell setup

1. Extract the ZIP.
2. Open PowerShell in the extracted `YatraaMitra` folder.
3. Install packages:

   ```powershell
   npm install
   ```

4. Copy the environment template:

   ```powershell
   Copy-Item .env.example .env
   ```

5. Edit `.env` and set your local PostgreSQL password/database URL.
6. Create a PostgreSQL database named `yatraamitra` using pgAdmin or psql.
7. Generate Prisma client and create database tables:

   ```powershell
   npx prisma generate
   npx prisma migrate dev --name init
   ```

8. Start the development server:

   ```powershell
   npm run dev
   ```

9. Open http://localhost:3000

## Logo

The supplied logo is expected at:

`public/images/yatraamitra-logo.jpeg`

If it is missing, copy your logo into that exact location. The project uses a text fallback if the file is unavailable.

## Company configuration

Edit `src/config/company.ts` to update public company details. The supplied domain is recorded as `www.yatraamitra.com`, but production DNS and email-domain configuration must only be done after confirming domain ownership and email setup.

## Claude Code

Start Claude Code from this folder:

```powershell
claude
```

Ask it to inspect the repository before making changes. Work phase by phase; do not ask it to implement live flights, hotels, payments or supplier integrations until credentials, contracts and requirements are ready.

## Current limitations

- No real flight or hotel inventory
- No payment processing
- No live booking/PNR generation
- No agent approval workflow yet
- No production-ready authentication/authorization
- Enquiry API expects a configured database
- Sample package content is illustrative, not a real offer

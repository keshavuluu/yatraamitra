# Agent authentication setup

The agent login supports approved, pre-provisioned accounts. The registration page remains a preview and does not save personal or banking details.

## Configure services

1. In Supabase, run [`supabase/migrations/20260601000000_agent_auth.sql`](../supabase/migrations/20260601000000_agent_auth.sql) using the Supabase SQL editor or your normal migration process.
2. Copy the project URL, publishable key, and service-role key into the local environment using the names in [`.env.example`](../.env.example). Keep the service-role key private and server-side.
3. In Supabase Auth, enable phone authentication and configure an SMS provider. Set the phone OTP length to 6 digits. Supabase sends and verifies the OTP; this app enforces a 30-second resend interval using the database RPC.

## Provision an agent

Create the agent in Supabase Auth first, set its email as confirmed, and set its confirmed phone to the Indian number in E.164 format (for example `+919876543210`) after the account has been verified through your approval process. Then insert a matching row in `public.agents` using that Auth user UUID as `id`, the same email, and the same phone. Set `status` to `approved` only after review. The Auth account ID, email, phone, and approval status must all match the same agent.

Password and phone login both use Supabase Auth. Phone login only sends an OTP for an approved agent whose Auth account has the same phone number; successful verification signs that exact account in.

## Session and data security

Auth tokens are stored in `HttpOnly`, `SameSite=Lax` cookies and marked `Secure` in production. The middleware validates claims before serving `/agent/dashboard`. RLS policies restrict profile, booking, and wallet reads to the authenticated agent; only the service role can provision or update those records. Do not expose the service-role key in client code.

The migration creates the agent-owned `agent_bookings` and `agent_wallets` tables as the dashboard data boundary. Populate those tables only from trusted server-side workflows.

## Customer package booking

Package details remain public. The “Book this holiday” action checks for a signed-in customer before redirecting to WhatsApp. Customer signup and login use Supabase Auth; the separate `public.customers` profile table distinguishes customers from agent accounts. Apply [`supabase/migrations/20261126000000_customer_accounts.sql`](../supabase/migrations/20261126000000_customer_accounts.sql) as well as the agent migration.

If Supabase email confirmation is enabled, add the app callback URL `/api/customer/auth/callback` to the project's allowed redirect URLs. Customer sign-up may require the customer to confirm their email before continuing to a booking.

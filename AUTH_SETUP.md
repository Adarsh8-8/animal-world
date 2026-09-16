# Supabase authentication setup

Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` plus the browser-safe `VITE_SUPABASE_PUBLISHABLE_KEY` from your Supabase project. Do not use a `service_role` key in this application.

In Supabase Authentication, enable Email and configure its confirmation policy to match your product. If email confirmation is enabled, the app shows a confirmation message after signup and waits for Supabase to establish a session.

For Google, enable the Google provider in Supabase and provide the Google OAuth Client ID and Client Secret in the Supabase dashboard. In Google Cloud, add Supabase's callback URL shown by that provider configuration as an authorized redirect URI.

Add `http://localhost:5173/auth` to Supabase Authentication URL Configuration for local development. Add your production callback URL in the same format, for example `https://your-domain.example/auth`, before deploying. The application builds its OAuth redirect from the current browser origin, so no production URL is hard-coded.

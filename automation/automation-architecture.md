## Automation Architecture Overview

### Supabase → n8n via Webhooks

- **Row-level triggers in Supabase** can call HTTP endpoints whenever data changes (e.g., product updated, order created, cart created).
- Configure each trigger to call the corresponding n8n webhook URL:
  - **Supabase sync workflow**: `POST http://localhost:5678/webhook/supabase-event`
  - **AI support workflow**: typically called by the app (see below), not directly by Supabase.
  - **Abandoned cart workflow**: `POST http://localhost:5678/webhook/cart-created`
  - **Vercel deploy workflow**: `POST http://localhost:5678/webhook/product-updated`
- Supabase triggers should send a minimal JSON payload containing IDs and event types (e.g., `user_id`, `order_id`, `product_id`, `event_type`, `updated_at`) that n8n can use to look up full records.

### Next.js → n8n Webhooks

- Your Next.js app can also call n8n webhooks directly for application-driven events.
- Common patterns:
  - **Server-side (API route / route handler)**:
    - Use `fetch` from a Next.js API route or server action to `POST` to n8n webhooks.
    - Example URLs (local development):  
      - `http://localhost:5678/webhook/support` for AI support
      - `http://localhost:5678/webhook/cart-created` for carts
      - `http://localhost:5678/webhook/supabase-event` for generic events
  - **Client-side**:
    - Prefer going through a Next.js API route, which then calls n8n, so you keep secrets and access control on the server.
- This lets your app trigger automations even when they are not driven by database changes (e.g., chat messages, UI actions).

### Workflow Purposes

- **`supabase-sync.json` – Supabase Sync**
  - Triggered by: Supabase (or app) calling `/webhook/supabase-event`.
  - Flow: Webhook → Fetch Supabase Data → Sync Vendor API → Sync Analytics API → Log Event.
  - Purpose: keep external vendor and analytics systems in sync with the latest state from Supabase.

- **`ai-support.json` – AI Support**
  - Triggered by: Next.js app (chat/support feature) calling `/webhook/support`.
  - Flow: Webhook → Fetch User Context (Supabase) → Call OpenAI API → Respond to Webhook → Log Interaction.
  - Purpose: provide AI-assisted customer support backed by live Supabase context and log all interactions for later analysis.

- **`abandoned-cart.json` – Abandoned Cart**
  - Triggered by: Supabase or app calling `/webhook/cart-created` when a cart is created/updated.
  - Flow: Webhook → Delay (3 hours) → Check Cart Status (Supabase) → IF cart not converted → Send Email → Log Event.
  - Purpose: automatically follow up on abandoned carts with reminder emails and log campaign performance.

- **`vercel-deploy.json` – Vercel Deploy**
  - Triggered by: Supabase or app calling `/webhook/product-updated` when products change.
  - Flow: Webhook → IF product_updated → Call Vercel Deploy Hook → Log Deployment.
  - Purpose: automatically trigger a Vercel deployment when catalog changes require a redeploy, and keep a record of why each deploy happened.

### Exporting and Importing Workflows in n8n

- **Importing workflows**
  - In the n8n UI, open the **Workflows** menu and choose **Import from file** or **Import from clipboard**.
  - Select one of the JSON files in `automation/workflows` (e.g., `supabase-sync.json`).
  - n8n will create a new workflow using the structure and node placeholders defined in the file.
  - After import, you can wire real credentials, queries, and conditions into the placeholder nodes.

- **Exporting workflows**
  - Open a workflow in n8n.
  - Use **Workflow → Export** (or the export icon) to download the JSON definition.
  - Save the file back into `automation/workflows` to version it in Git.
  - This lets you keep your automation designs in the same repository as your Next.js + Supabase code.

### API Keys and Credentials in n8n

- **Use n8n Credentials for secrets**:
  - Define credentials for:
    - Supabase (URL + service key)
    - Vercel (deploy hook URL or API token)
    - Vendor API (base URL + API key)
    - Analytics API (ingestion URL + API key)
    - OpenAI (or other LLM provider) API key
    - Email provider (SMTP, SendGrid, etc.)
  - Attach these credentials to the appropriate nodes (Supabase, HTTP Request, Email) instead of hard-coding secrets in nodes or in the JSON.

- **Environment variables (optional)**:
  - n8n can also read environment variables from its runtime environment.
  - This is useful when running n8n in Docker or on a server; you can inject secrets via env vars and reference them from credentials or node parameters.

- **Separation of concerns**:
  - The **Next.js app** and **Supabase** should only know public or limited-scope keys.
  - **n8n** holds the sensitive integration details and fans out to external services on your behalf.
  - Version control the workflow JSON files, but keep actual credential values out of Git; store them only in n8n’s credentials store and your environment configuration.


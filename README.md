# OneStore

A curated design store built with Next.js, TypeScript, Tailwind CSS, and Supabase.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Backend**: Supabase (database + auth-ready)

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure Supabase**
   - Create a project at [supabase.com](https://supabase.com)
   - Copy `.env.local.example` to `.env.local`
   - Add your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`

3. **Run the migration**
   - In the Supabase dashboard, go to SQL Editor
   - Run the contents of `supabase/migrations/001_products.sql` to create the products table and seed sample data

4. **Start the dev server**
   ```bash
   npm run dev
   ```

Visit [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
├── app/              # App Router pages
│   ├── page.tsx      # Home / product listing
│   ├── cart/         # Cart page
│   └── products/    # Product detail pages
├── components/       # Reusable UI components
├── lib/              # Supabase client, cart context
└── types/            # TypeScript types
```

## Features

- Farfetch-inspired UI: announcement bar, header (nav + search + icons), department grid
- "Choose a department" homepage with 2×2 category cards (Furniture, Lighting, Decor, Textiles)
- Product catalog (shop page) fetched from Supabase
- Product detail pages with add-to-cart
- Client-side cart with quantity updates
- Minimal black/white aesthetic with dark footer

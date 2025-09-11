# Quote App

A Next.js app that displays random inspirational quotes. Quotes are stored in Supabase and served via a simple API route.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS v4
- Supabase (Postgres + Auth + APIs)

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Environment variables

Create a `.env.local` file in the project root with:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Get these from Supabase Dashboard → Settings → API.

### 3) Create the database table

In your Supabase Dashboard → SQL Editor, run:

```sql
CREATE TABLE IF NOT EXISTS quotes (
  id SERIAL PRIMARY KEY,
  text TEXT NOT NULL,
  author TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

INSERT INTO quotes (text, author) VALUES
('The only way to do great work is to love what you do.', 'Steve Jobs'),
('Innovation distinguishes between a leader and a follower.', 'Steve Jobs'),
('Life is what happens to you while you' || chr(39) || 're busy making other plans.', 'John Lennon'),
('The future belongs to those who believe in the beauty of their dreams.', 'Eleanor Roosevelt'),
('It is during our darkest moments that we must focus to see the light.', 'Aristotle'),
('Success is not final, failure is not fatal: it is the courage to continue that counts.', 'Winston Churchill'),
('The only impossible journey is the one you never begin.', 'Tony Robbins'),
('In the middle of difficulty lies opportunity.', 'Albert Einstein'),
('Believe you can and you' || chr(39) || 're halfway there.', 'Theodore Roosevelt'),
('The best time to plant a tree was 20 years ago. The second best time is now.', 'Chinese Proverb'),
('Your limitation—it' || chr(39) || 's only your imagination.', 'Unknown'),
('Push yourself, because no one else is going to do it for you.', 'Unknown'),
('Great things never come from comfort zones.', 'Unknown'),
('Dream it. Wish it. Do it.', 'Unknown'),
('Don' || chr(39) || 't wait for opportunity. Create it.', 'Unknown');
```

### 4) Run the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## API

- GET `/api/quotes` → returns a random quote from the `quotes` table

Example response:

```json
{
  "id": 15,
  "text": "Don't wait for opportunity. Create it.",
  "author": "Unknown",
  "created_at": "2025-09-11T04:00:00.000Z"
}
```

## Project Structure

- `app/page.tsx` — UI for displaying quotes
- `app/api/quotes/route.ts` — API route fetching quotes from Supabase
- `lib/supabase.ts` — Supabase client configuration
- `styles/globals.css` — global styles

## Deployment

- Set the same environment variables in your hosting platform
- Ensure the Supabase table exists in your production project

## Troubleshooting

- Unknown at-rule `@apply` in editor: install Tailwind CSS IntelliSense and/or set VS Code setting `"css.lint.unknownAtRules": "ignore"`.
- Supabase fetch failed: verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and that your project is active.

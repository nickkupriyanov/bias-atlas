# Bias Atlas

Bias Atlas is an MVP educational website for exploring cognitive biases through practical explanations, everyday examples, work/product examples, and antidotes.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Local JSON data

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Project Structure

```text
app/
  page.tsx
  about/page.tsx
  biases/[id]/page.tsx
  layout.tsx
  globals.css
components/
  Hero.tsx
  BiasCard.tsx
  BiasGrid.tsx
  CategoryFilter.tsx
  SearchInput.tsx
  RelatedBiases.tsx
data/
  biases.json
lib/
  biases.ts
  types.ts
```

## Data

All cognitive bias content lives in `data/biases.json`. Each entry includes:

- `id`
- `title`
- `category`
- `shortDescription`
- `longDescription`
- `everydayExample`
- `workExample`
- `howToNotice`
- `antidote`
- `relatedBiasIds`

There is no backend, authentication, database, or user account layer.

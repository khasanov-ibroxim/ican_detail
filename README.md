# iCan Detail

Next.js App Router storefront/catalogue for iCan Detail. All products, brands, categories and bilingual text remain static in `lib/store/data.ts` as requested; no database or backend was introduced.

## Requirements
- Node.js 20+ (recommended)
- npm

## Local development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production
```bash
npm run build
npm run start
```

## Environment
Set `NEXT_PUBLIC_SITE_URL` to the production canonical origin (for example, your website domain). Sitemap and metadata use this variable. If unset, they fall back to Vercel's deployment URL or localhost.

## Catalogue data
- `lib/store/data.ts`: products, categories, brands, bilingual copy and filtering
- Language choice persists in browser localStorage
- Search/filter/sort query parameters can be shared via URL

## Routes
Home, catalogue, search, product detail, category/brand pages, about, delivery, contact, FAQ and privacy.

# Shifa Ruqaiyah Center Record System

A Bengali, mobile-first Next.js and Supabase application for three PDF-backed record workflows:

- Member Form (`MBR-YYYY-######`)
- Official Record Form (`SRC-YYYY-######`)
- Refund Form (`RTF-YYYY-######`)

Records are stored in Supabase. Each record can be rendered over its original form template and downloaded as a high-resolution PDF.

## Setup

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Run the complete SQL in `supabase/schema.sql` through the Supabase SQL Editor before submitting forms.

Environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_YOUR_KEY
```

See `README-BN.md` for the complete Bengali installation, migration, deployment, PDF-alignment, security, and troubleshooting guide.

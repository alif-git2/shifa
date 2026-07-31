# শিফা রুকাইয়াহ সেন্টার - সম্পূর্ণ তিন-ফর্ম রেকর্ড সিস্টেম

এই Next.js প্রজেক্টে তিনটি সক্রিয় ফর্ম রয়েছে:

1. **সদস্য ফর্ম** - `MBR-YYYY-000001`
2. **অফিসিয়াল রেকর্ড ফর্ম** - `SRC-YYYY-000001`
3. **টাকা ফেরত ফর্ম** - `RTF-YYYY-000001`

প্রতিটি ফর্ম জমা দিলে তথ্য Supabase ডেটাবেজে সংরক্ষিত হয়। রেকর্ডের বিস্তারিত পৃষ্ঠা থেকে সংশ্লিষ্ট মূল PDF ডিজাইনের ওপর তথ্য ও checkbox বসিয়ে PDF ডাউনলোড করা যায়।

## প্রধান ফিচার

- বাংলা mobile-first dashboard
- Supabase email/password login
- তিনটি সম্পূর্ণ কার্যকর ফর্ম
- প্রতিটি ফর্মের জন্য আলাদা auto-generated ID
- server-side validation ও allowed-field filtering
- searchable এবং filterable record history
- pagination
- form-specific record details
- মূল PDF design-এর সঙ্গে matching output
- responsive login page with official logo
- client-side PDF generation

## দ্রুত চালু করার ধাপ

### ১. Node.js

Node.js 20 LTS বা নতুন সংস্করণ ব্যবহার করুন।

```bash
node -v
npm -v
```

### ২. Package install

```bash
npm install
```

### ৩. Supabase schema

Supabase Dashboard খুলুন:

```text
SQL Editor -> New query
```

`supabase/schema.sql` ফাইলের সম্পূর্ণ SQL paste করে **Run** করুন। পুরোনো প্রজেক্টের table থাকলেও SQL migration-compatible।

### ৪. Admin user তৈরি

```text
Supabase Dashboard -> Authentication -> Users -> Add user
```

একটি admin email ও password তৈরি করুন। Public sign-up বন্ধ রাখুন।

### ৫. Environment variables

`.env.local.example` কপি করে `.env.local` তৈরি করুন:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_YOUR_KEY
```

Service Role key browser-side environment variable-এ ব্যবহার করবেন না।

### ৬. Development server

```bash
npm run dev
```

তারপর ব্রাউজারে খুলুন:

```text
http://localhost:3000
```

## পুরোনো প্রজেক্ট আপডেট করার নিয়ম

1. পুরোনো project folder backup নিন।
2. এই ZIP-এর ফাইলগুলো project folder-এ copy/replace করুন।
3. `npm install` চালান।
4. Supabase SQL Editor-এ নতুন `supabase/schema.sql` সম্পূর্ণ চালান।
5. `.env.local` যাচাই করুন।
6. `npm run dev` দিয়ে test করুন।

পুরোনো `form_2` record থাকলে schema সেটিকে `member_form` এবং `form_3` record-কে `refund_form`-এ migrate করে।

## PDF template ও alignment

Template files:

```text
public/templates/shifa-record-template.png
public/templates/shifa-member-template.png
public/templates/shifa-refund-template.png
```

Source PDFs:

```text
public/templates/shifa-record-template-source.pdf
public/templates/shifa-member-template-source.pdf
public/templates/shifa-refund-template-source.pdf
```

সব text, checkbox এবং ID-box coordinate এখানে:

```text
src/lib/pdf-layout.js
```

PDF rendering logic:

```text
src/components/PdfRecord.js
src/components/PdfDownloadButton.js
```

Template image পরিবর্তন করলে একই pixel dimensions রাখতে হবে অথবা `src/lib/pdf-layout.js`-এর canvas এবং সব coordinates নতুন করে calibrate করতে হবে।

## Form routes

```text
/forms/member/new
/forms/official-record/new
/forms/refund/new
```

পুরোনো routes backward-compatible redirect দেয়:

```text
/forms/form-2 -> /forms/member/new
/forms/form-3 -> /forms/refund/new
```

## ID format

- সদস্য: `MBR-2026-000001`
- অফিসিয়াল: `SRC-2026-000001`
- টাকা ফেরত: `RTF-2026-000001`

প্রতিটি form type-এর আলাদা PostgreSQL sequence রয়েছে। বছর server date থেকে স্বয়ংক্রিয়ভাবে আসে।

## Production deploy

Vercel-এ project import করার পর Environment Variables-এ যোগ করুন:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
```

তারপর Deploy করুন। Supabase Authentication settings-এ production domain প্রয়োজন হলে Site URL/Redirect URLs-এ যোগ করুন।

## নিরাপত্তা

- `.env.local` GitHub-এ commit করবেন না।
- Supabase public sign-up বন্ধ রাখুন।
- শুধু বিশ্বাসযোগ্য admin user তৈরি করুন।
- patient record বা generated PDF public link-এ share করবেন না।
- বর্তমান RLS policy অনুযায়ী সব authenticated admin সব record দেখতে পারে। আলাদা branch/user restriction দরকার হলে policy পরিবর্তন করতে হবে।
- Database backup নিয়মিত রাখুন।

## গুরুত্বপূর্ণ সীমাবদ্ধতা

Generated PDF-এ original source PDF page অপরিবর্তিত থাকে এবং form data একটি high-resolution transparent overlay হিসেবে বসে। তাই template sharp থাকে, তবে নতুন লেখা selectable/searchable নয়। Mobile device দুর্বল হলে PDF তৈরিতে কয়েক সেকেন্ড লাগতে পারে।

## Troubleshooting

### ফর্ম submit হচ্ছে না

- `supabase/schema.sql` সম্পূর্ণ চালানো হয়েছে কি না পরীক্ষা করুন।
- Browser console এবং terminal error দেখুন।
- `.env.local` key ও URL যাচাই করুন।

### Member form submit-এ database error

পুরোনো schema-তে `phone` required ছিল। নতুন `schema.sql` চালালে member form-এর জন্য phone nullable হবে।

### PDF-তে লেখা সরে গেছে

- Browser zoom 100% রাখুন।
- সংশ্লিষ্ট source PDF বা editor preview পরিবর্তন হয়েছে কি না দেখুন।
- `src/lib/pdf-layout.js`-এ সংশ্লিষ্ট field-এর `left`, `top`, `width`, `height` ২-৫ pixel করে adjust করুন।

### PDF তৈরি হচ্ছে না

- `public/templates`-এর সংশ্লিষ্ট source PDF browser-এ সরাসরি খুলছে কি না দেখুন।
- browser memory কম থাকলে অন্য device বা desktop browser ব্যবহার করুন।
- ad blocker বা strict browser privacy setting local images block করছে কি না দেখুন।

---

## PDF Layout Studio (Live alignment editor)

PDF download করার পর Chrome PDF viewer-এ overlay text-এর position স্থায়ীভাবে পরিবর্তন করা যায় না। এই project-এ real source PDF page-এর exact preview ব্যবহার করা browser-based live alignment editor যোগ করা হয়েছে।

Login করার পর নিচের navigation থেকে **PDF সেটিং** খুলুন, অথবা সরাসরি যান:

```text
/tools/pdf-layout
```

### Editor-এ যা করা যায়

- সদস্য, অফিসিয়াল রেকর্ড এবং টাকা ফেরত—তিনটি template নির্বাচন
- Text box drag করে X/Y position পরিবর্তন
- Text box resize handle দিয়ে width/height পরিবর্তন
- Font size, minimum font size, line height, font weight ও padding পরিবর্তন
- Alignment: left, center বা right
- Checkbox drag; checkbox size ও stroke পরিবর্তন
- NID group drag; cell width, height, font size ও cell count পরিবর্তন
- Grid overlay এবং optional snap-to-grid
- Arrow key দিয়ে 1px এবং Shift + Arrow দিয়ে 10px movement
- Sample text পরিবর্তন করে long Bengali/English text পরীক্ষা
- Browser localStorage-এ automatic draft save
- Real source PDF-এর ওপর Test PDF download
- Selected CSS copy
- Complete form config copy
- JSON backup download

### Final config project-এ বসানো

1. Editor থেকে **পুরো config কপি** চাপুন।
2. এই file খুলুন:

```text
src/lib/pdf-layout.js
```

3. সংশ্লিষ্ট block replace করুন:

```text
member_form
অথবা official_record
অথবা refund_form
```

4. File save করুন এবং development server restart করুন:

```bash
npm run dev
```

5. একটি test submission থেকে PDF download করে final print alignment পরীক্ষা করুন।

> Browser Inspect-এ করা manual style change refresh করলে হারিয়ে যায়। Layout Studio valid JavaScript config export করে, তাই source code-এ স্থায়ীভাবে সংরক্ষণ করা যায়।

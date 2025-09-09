# KYC Dashboard — Next.js 14 + Tailwind + Recharts

This is a reference implementation of the KYC Dashboard assignment.

## 🚀 Tech
- Next.js 14 (App Router)
- Tailwind CSS
- Recharts
- lucide-react icons
- Mock API via `app/api/dashboard/route.ts`
- Dark mode via `next-themes`

## 📦 Setup
```bash
pnpm i  # or npm i / yarn
pnpm dev  # or npm run dev / yarn dev
```

Open http://localhost:3000

## 🧩 Features
- Sidebar navigation with active state & collapse
- Top navbar with breadcrumb, search, notifications, date, theme toggle
- KPI cards (New KYC, Modified KYC) with delta arrows
- Bar chart: Individual vs Non-Individual (Today vs Yesterday)
- Status cards: Initiated, Under Process, Registered, Validated, Hold, Docs Pending
- Categories section: RI & NRI progress for Individual / Non-Individual
- Donut chart: Solicited, Received, Consumed, Pending
- PAN & Data stats: with and without image
- Tabs: Today / This Month / Custom, and view filter All / Individual / Non-Individual
- Responsive + dark mode
- Loading skeletons

## 🗂️ Project Structure
```
app/
  api/dashboard/route.ts    # mock API
  layout.tsx
  page.tsx
  globals.css
components/
  Sidebar.tsx
  Navbar.tsx
  KPICard.tsx
  StatusCard.tsx
  Progress.tsx
  Charts.tsx
tailwind.config.ts
postcss.config.js
tsconfig.json
next.config.ts
```

## 🔧 Notes
- Charts use default colors as required.
- You can wire a real backend later by replacing the API route.
- For deployment, run `npm run build && npm start`.
```


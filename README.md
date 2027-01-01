# 💸 Finance Tracker (Next.js + Supabase)

A private, AI-powered personal finance tracker. Log transactions, set budgets, and get AI-written reports. It runs in the browser, so there's **nothing to install**.

This is the improved, Vercel-hosted rebuild of the original [Streamlit version](https://github.com/rakshita-vijay/finance-tracker-streamlit). It has the same features, but it now has real authentication, a real database, and saved report history.

👉 **Live app:** [Click here](https://finance-tracker-vercel-app.vercel.app/)

✨ **Try it:** demo@example.com / demo123

---

## 🌟 Highlights

- **Real auth:** Supabase Auth with email and password. The old plaintext `user_credentials.txt` is gone.
- **Real database:** Postgres tables (`transactions`, `budgets`, `reports`) replace per-user CSV/TXT/PDF files. Nothing disappears on refresh or redeploy.
- **Strict user isolation:** Row Level Security on every table means one user can never read or write another user's rows.
- **AI reports with history:** Every report you generate is saved and listed on the Reports page.
- **Multiple exports:** Download your data as CSV, TXT, PDF, Markdown, or ZIP.
- **Stateless and serverless:** It runs on Vercel with no filesystem dependence.
- **Quota-friendly AI:** Rotates across multiple Gemini keys when one hits its limit.

---

## ✨ Features

- **🔐 Authentication**
  - Register with an email or username; log in with your email or, for username-only accounts, your username.
  - Email confirmation is optional (set in Supabase).
- **🧾 Add Transactions**
  - Log expenses and income with full details.
  - Rows are stored in your own account, protected by RLS.
- **📊 View Spending**
  - See only your own transaction history in a table view.
- **💰 Budgets**
  - Set or update monthly and yearly budgets.
  - The app warns you when you're overspending and suggests strategies.
- **📝 AI Reports**
  - A staged pipeline of analyst, budget-auditor, and consultant agents writes your report.
  - Every report is saved and listed on the Reports page.
- **⬇️ Downloads**
  - Export CSV, TXT (ASCII table), PDF, Markdown, or a ZIP of everything.
- **🗑️ Wipe Transactions**
  - Clears your transactions after password confirmation.
- **⚙️ Account Settings**
  - Log out, or delete your account (password-gated).
  - The demo account is protected from wiping and deletion.

---

## 🔄 What Changed From the Streamlit Version

| Area | Streamlit version | This version |
|---|---|---|
| Auth | Plaintext `user_credentials.txt` | Supabase Auth (email + password) |
| Storage | Per-user CSV/TXT/PDF/MD files | Postgres tables with RLS |
| Backup | Auto-push to GitHub | Managed by Supabase |
| AI reports | CrewAI multi-agent pipeline | Staged multi-agent pipeline in TypeScript (Gemini) |
| Report history | Vanished on redeploy | Saved in the `reports` table |
| Hosting | Streamlit Cloud | Vercel |

- **Kept 1:1:** add transactions, view spending, budgets, all export formats, password-gated wipe and delete, demo-account protection, and AI reports (reimplemented).
- **Dropped on purpose:**
  - `p7_Cleanup.py` (the pycache and temp-file cleanup).
  - The GitHub auto-push (`utils/git_utils.py`).
  - Both only existed because of the local-filesystem storage model. A stateless serverless deployment has no equivalent, and Supabase now does that job.

---

## 🔒 Security & Privacy

- **Row Level Security** is on every table, replacing the old "private folder per username" model.
- **Account deletion** calls a `delete_own_account()` Postgres function (see `supabase/schema.sql`).
  - The client never needs a service-role key.
  - Deleting the `auth.users` row cascades to `transactions`, `budgets`, and `reports`.
- **AI reports** send your transaction data to Google's Gemini API to generate insights. Use the app with that in mind.
- **Demo account:** protected from wiping and deletion (enabled via `DEMO_EMAIL`).

---

## 🧰 Tech Stack

- **Next.js** for UI and server routes
- **Supabase** for Auth, Postgres, and RLS
- **Google Gemini** for AI reports
- **Vercel** for hosting
- **TypeScript** for the whole codebase

---

## 🗂️ Repo Structure

```text
finance-tracker-vercel-app/
│
├── app/                          # Next.js pages and routes
│   ├── api/
│   │   ├── download/             # CSV/TXT/PDF/ZIP/MD exports
│   │   └── reports/stages/       # Staged AI report pipeline
│   ├── login/                    # Sign in / register
│   ├── transactions/             # Add transactions
│   ├── spending/                 # View spending history
│   ├── budget/                   # Monthly/yearly budgets
│   ├── reports/                  # Generate and view reports
│   ├── downloads/                # Download your data
│   ├── wipe/                     # Password-gated transaction wipe
│   ├── settings/                 # Log out, delete account
│   ├── components/Markdown.tsx   # Renders report markdown
│   ├── Sidebar.tsx               # Main navigation menu
│   └── layout.tsx                # Shared app layout
│
├── lib/                          # Core logic and helpers
│   ├── agents/                   # AI agent roles
│   │   ├── analyst.ts            # Analyzes spending patterns
│   │   ├── budgetAuditor.ts      # Cross-checks budget figures
│   │   ├── consultant.ts         # Writes the final report
│   │   ├── tableGenerator.ts     # Builds transaction tables
│   │   └── tableConformer.ts     # Fixes table formatting
│   ├── supabase/                 # Browser and server clients
│   ├── aiReport.ts               # Report pipeline orchestration
│   ├── gemini.ts                 # Gemini calls, key rotation
│   ├── budgetMath.ts             # Budget calculations
│   ├── csv.ts, asciiTable.ts, pdf.ts  # Export format builders
│   └── types.ts                  # Shared TypeScript types
│
├── supabase/
│   └── schema.sql                # Tables, RLS, delete function
│
├── middleware.ts                 # Route protection, session refresh
├── next.config.mjs               # Next.js configuration
├── .env.example                  # Env variable template
├── package.json                  # Dependencies and scripts
└── README.md                     # This file!
```

---

## 🚀 Setup (Self-Hosting)

Just want to use the app? Open the live link above. These steps are only for running your own copy.

### 1. Create the Supabase project

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL editor, run `supabase/schema.sql` from this repo.
3. Go to **Authentication → Providers → Email**. Turn "Confirm email" on or off as you prefer. If it's on, new users must click the confirmation link before their first login.
4. Copy the **Project URL** and **anon public key** from Settings → API.

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill it in:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
GEMINI_API_KEY=...            # from Google AI Studio
DEMO_EMAIL=demo@example.com   # optional: enables a protected demo account

# Optional: extra free-tier Gemini keys, rotated when one hits its quota (429).
# Use GEMINI_API_KEY_2/_3/_4, or one comma-separated GEMINI_API_KEYS list.
GEMINI_API_KEY_2=...
GEMINI_API_KEY_3=...
GEMINI_API_KEY_4=...
```

### 3. Run locally

```bash
npm install
npm run dev
```

### 4. Deploy to Vercel

1. Push this repo to GitHub.
2. Import it in Vercel.
3. Add the same environment variables under Project Settings → Environment Variables.
4. Deploy.

---

## 📝 Known Quirks & Tips

- **Gemini quota limits:** free-tier keys can hit daily or per-minute limits (429). Add extra keys to rotate through them.
- **Email confirmation:** if it's enabled in Supabase, you must confirm your email before you can log in.
- **Demo account:** it is blocked from wiping wipe transactions and deleting itself.
- **Account deletion is permanent:** it removes all your transactions, budgets, and saved reports.

---

## 🤝 History & License

- Evolved from the original [Streamlit prototype](https://github.com/rakshita-vijay/finance-tracker-streamlit)
- License: MIT

---

**Built with ❤️ by Rakshita and lots of ☕**

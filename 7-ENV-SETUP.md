# ENVIRONMENT SETUP GUIDE
# Newhomes Ocean Park Dashboard

> **Version:** 2.0
> **Updated:** 17/01/2026

---

# MỤC LỤC

1. [Prerequisites](#1-prerequisites)
2. [Supabase Setup](#2-supabase-setup)
3. [Project Setup](#3-project-setup)
4. [Vercel Deployment](#4-vercel-deployment)
5. [Environment Variables](#5-environment-variables)
6. [Database Migration](#6-database-migration)
7. [Troubleshooting](#7-troubleshooting)

---

# 1. PREREQUISITES

## 1.1 Required Accounts

| Service | URL | Purpose |
|---------|-----|---------|
| Supabase | https://supabase.com | Database, Auth, API |
| Vercel | https://vercel.com | Hosting, CI/CD |
| GitHub | https://github.com | Source code |

## 1.2 Required Tools

```bash
# Node.js (v18+)
node --version  # v18.x.x or higher

# npm or pnpm
npm --version   # 9.x.x or higher
# or
pnpm --version  # 8.x.x or higher

# Git
git --version
```

## 1.3 Recommended VS Code Extensions

```
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- TypeScript Vue Plugin (Volar)
- Supabase
```

---

# 2. SUPABASE SETUP

## 2.1 Create Project

1. Go to https://supabase.com/dashboard
2. Click **"New Project"**
3. Fill in:
   - **Name:** `newhomes-ocean-park`
   - **Database Password:** (generate strong password, save it!)
   - **Region:** `Southeast Asia (Singapore)` ← closest to Vietnam
   - **Pricing Plan:** Free tier is enough for development

4. Click **"Create new project"**
5. Wait 2-3 minutes for project to be ready

## 2.2 Get API Keys

After project is created:

1. Go to **Settings** → **API**
2. Copy these values:

| Key | Location | Usage |
|-----|----------|-------|
| Project URL | `API Settings` | `NEXT_PUBLIC_SUPABASE_URL` |
| anon/public key | `Project API keys` | `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| service_role key | `Project API keys` | `SUPABASE_SERVICE_ROLE_KEY` (server only!) |

⚠️ **IMPORTANT:** Never expose `service_role` key in client-side code!

## 2.3 Configure Auth

1. Go to **Authentication** → **Providers**
2. **Email:**
   - Enable "Email"
   - Disable "Confirm email" (for development)
   - Enable "Secure email change"

3. **Google (optional):**
   - Enable "Google"
   - Add Google OAuth credentials (from Google Cloud Console)

4. Go to **Authentication** → **URL Configuration**
   - Site URL: `http://localhost:3000` (development)
   - Redirect URLs: Add `http://localhost:3000/**`

## 2.4 Run Database Migrations

1. Go to **SQL Editor**
2. Run the migration file: `database-seed.sql`

```sql
-- Copy entire content from database-seed.sql and run
```

Or use Supabase CLI:

```bash
# Install Supabase CLI
npm install -g supabase

# Login
supabase login

# Link project
supabase link --project-ref YOUR_PROJECT_REF

# Run migrations
supabase db push
```

## 2.5 Verify Setup

1. Go to **Table Editor**
2. Check that these tables exist:
   - `users`
   - `sections`
   - `tasks`
   - `task_groups`
   - `kpis`
   - `settings`

3. Check that seed data is present:
   - 6 sections
   - 15+ task groups
   - 50+ tasks

---

# 3. PROJECT SETUP

## 3.1 Clone Repository

```bash
# Clone
git clone https://github.com/newhomes/ocean-park-dashboard.git
cd ocean-park-dashboard

# Install dependencies
npm install
# or
pnpm install
```

## 3.2 Create Environment File

```bash
# Copy example env file
cp .env.example .env.local
```

## 3.3 Configure Environment Variables

Edit `.env.local`:

```env
# =============================================================================
# SUPABASE
# =============================================================================

# Project URL (from Supabase Dashboard → Settings → API)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co

# Anon/Public Key (safe to expose)
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Service Role Key (server-side only, NEVER expose!)
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# =============================================================================
# APP CONFIG
# =============================================================================

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Environment
NODE_ENV=development

# =============================================================================
# OPTIONAL
# =============================================================================

# Analytics (optional)
# NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Sentry (optional)
# SENTRY_DSN=https://xxx@xxx.ingest.sentry.io/xxx
```

## 3.4 Run Development Server

```bash
npm run dev
# or
pnpm dev
```

Open http://localhost:3000

## 3.5 Create First Admin User

1. Go to Supabase Dashboard → **Authentication** → **Users**
2. Click **"Add user"** → **"Create new user"**
3. Enter:
   - Email: `huanglu@newhomes.vn`
   - Password: (your password)
   - Auto Confirm User: ✓
4. Click **"Create user"**

5. Update user role in database:
```sql
UPDATE users 
SET role = 'admin' 
WHERE email = 'huanglu@newhomes.vn';
```

---

# 4. VERCEL DEPLOYMENT

## 4.1 Connect Repository

1. Go to https://vercel.com/dashboard
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Select the repository: `newhomes/ocean-park-dashboard`

## 4.2 Configure Build Settings

| Setting | Value |
|---------|-------|
| Framework Preset | Next.js |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Output Directory | `.next` |
| Install Command | `npm install` |

## 4.3 Add Environment Variables

In Vercel project settings → **Environment Variables**:

| Key | Value | Environment |
|-----|-------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxx.supabase.co` | All |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJ...` | All |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJ...` | Production, Preview |
| `NEXT_PUBLIC_APP_URL` | `https://your-domain.vercel.app` | Production |

## 4.4 Deploy

1. Click **"Deploy"**
2. Wait for build to complete (~2-3 minutes)
3. Your app is live at: `https://your-project.vercel.app`

## 4.5 Configure Custom Domain (Optional)

1. Go to **Settings** → **Domains**
2. Add domain: `dashboard.newhomes.vn`
3. Configure DNS:
   - Type: `CNAME`
   - Name: `dashboard`
   - Value: `cname.vercel-dns.com`

## 4.6 Update Supabase Redirect URLs

After deployment, update Supabase:

1. Go to Supabase → **Authentication** → **URL Configuration**
2. Update Site URL: `https://dashboard.newhomes.vn`
3. Add Redirect URLs:
   - `https://dashboard.newhomes.vn/**`
   - `https://your-project.vercel.app/**`

---

# 5. ENVIRONMENT VARIABLES

## 5.1 Complete Variable List

```env
# =============================================================================
# REQUIRED - Supabase
# =============================================================================
NEXT_PUBLIC_SUPABASE_URL=           # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=      # Supabase anon key (public)
SUPABASE_SERVICE_ROLE_KEY=          # Supabase service role key (private)

# =============================================================================
# REQUIRED - App
# =============================================================================
NEXT_PUBLIC_APP_URL=                # Full app URL (http://localhost:3000 or production URL)

# =============================================================================
# OPTIONAL - Features
# =============================================================================
NEXT_PUBLIC_ENABLE_AUTH=true        # Enable/disable auth (default: true)
NEXT_PUBLIC_ENABLE_ANALYTICS=false  # Enable/disable analytics

# =============================================================================
# OPTIONAL - Analytics
# =============================================================================
NEXT_PUBLIC_GA_ID=                  # Google Analytics 4 ID
NEXT_PUBLIC_POSTHOG_KEY=            # PostHog key
NEXT_PUBLIC_POSTHOG_HOST=           # PostHog host

# =============================================================================
# OPTIONAL - Error Tracking
# =============================================================================
SENTRY_DSN=                         # Sentry DSN
SENTRY_ORG=                         # Sentry organization
SENTRY_PROJECT=                     # Sentry project

# =============================================================================
# DEVELOPMENT ONLY
# =============================================================================
ANALYZE=false                       # Enable bundle analyzer
```

## 5.2 Environment-Specific Values

### Development (`.env.local`)
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

### Production (Vercel)
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
NEXT_PUBLIC_APP_URL=https://dashboard.newhomes.vn
NODE_ENV=production
```

## 5.3 Security Notes

| Variable | Client | Server | Notes |
|----------|--------|--------|-------|
| `NEXT_PUBLIC_*` | ✅ | ✅ | Exposed to browser |
| `SUPABASE_SERVICE_ROLE_KEY` | ❌ | ✅ | Never expose! |
| `SENTRY_DSN` | ❌ | ✅ | Server-only |

---

# 6. DATABASE MIGRATION

## 6.1 Migration Files

```
supabase/
├── migrations/
│   ├── 20260117000000_initial_schema.sql
│   ├── 20260117000001_seed_sections.sql
│   ├── 20260117000002_seed_tasks.sql
│   └── 20260117000003_seed_kpis.sql
└── seed.sql
```

## 6.2 Run Migrations (Supabase CLI)

```bash
# Install CLI
npm install -g supabase

# Login
supabase login

# Link to project
supabase link --project-ref YOUR_PROJECT_REF

# Run all migrations
supabase db push

# Reset database (DANGER: deletes all data!)
supabase db reset
```

## 6.3 Run Migrations (Manual)

1. Go to Supabase Dashboard → **SQL Editor**
2. Run each migration file in order
3. Verify in **Table Editor**

## 6.4 Seed Data

```bash
# Using CLI
supabase db seed

# Or run seed.sql manually in SQL Editor
```

---

# 7. TROUBLESHOOTING

## 7.1 Common Issues

### "Invalid API key"
```
Error: Invalid API key
```
**Solution:**
- Check `NEXT_PUBLIC_SUPABASE_ANON_KEY` is correct
- Make sure you're using the `anon` key, not `service_role`
- Restart dev server after changing env vars

### "relation does not exist"
```
Error: relation "tasks" does not exist
```
**Solution:**
- Run database migrations
- Check Supabase Table Editor for tables

### "JWT expired"
```
Error: JWT expired
```
**Solution:**
- Clear browser cookies
- Re-login
- Check Supabase Auth settings

### Build fails on Vercel
```
Error: Module not found
```
**Solution:**
- Check all dependencies in `package.json`
- Make sure env vars are set in Vercel
- Check build logs for specific error

### Hydration mismatch
```
Warning: Text content did not match
```
**Solution:**
- Use `suppressHydrationWarning` for dynamic content
- Move client-only code to `useEffect`
- Use `dynamic` import with `ssr: false`

## 7.2 Debug Checklist

```markdown
□ Node.js version is 18+
□ All env vars are set correctly
□ Supabase project is active
□ Database migrations are run
□ Auth is configured
□ CORS is configured (Supabase)
□ Redirect URLs are set
□ Service role key is NOT exposed
```

## 7.3 Useful Commands

```bash
# Check env vars
printenv | grep NEXT_PUBLIC

# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
npm install

# Check Supabase connection
npx supabase db ping

# Generate types from Supabase
npx supabase gen types typescript --project-id YOUR_PROJECT_REF > types/supabase.ts
```

## 7.4 Support Resources

| Resource | URL |
|----------|-----|
| Next.js Docs | https://nextjs.org/docs |
| Supabase Docs | https://supabase.com/docs |
| Vercel Docs | https://vercel.com/docs |
| shadcn/ui | https://ui.shadcn.com |
| Tailwind CSS | https://tailwindcss.com/docs |

---

# QUICK START CHECKLIST

```markdown
## Setup (First Time)

□ 1. Create Supabase project
□ 2. Copy API keys
□ 3. Clone repository
□ 4. Create .env.local
□ 5. Run migrations
□ 6. Create admin user
□ 7. Run `npm run dev`
□ 8. Test login at localhost:3000

## Deploy (Production)

□ 1. Push code to GitHub
□ 2. Create Vercel project
□ 3. Add env vars in Vercel
□ 4. Deploy
□ 5. Update Supabase redirect URLs
□ 6. Test production site
□ 7. Configure custom domain (optional)
```

---

*End of Environment Setup Guide*

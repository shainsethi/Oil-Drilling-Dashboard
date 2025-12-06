# NeonDB Setup Guide

## Quick Setup (5 Minutes)

### 1. Create NeonDB Account

1. Visit https://neon.tech
2. Sign up with GitHub (recommended) or email
3. Click "Create Project"

### 2. Create Database

1. **Project Name**: `oil-drilling-dashboard`
2. **Database Name**: `drilling_data`
3. **Region**: Choose closest to you
4. Click "Create Project"

### 3. Get Connection String

After project creation, you'll see the connection string:

```
postgresql://username:password@ep-xxx-xxx.region.aws.neon.tech/drilling_data?sslmode=require
```

**Copy this entire connection string!**

### 4. Configure Environment Variables

Create/update `.env.local` file in project root:

```env
# NeonDB PostgreSQL Connection
DATABASE_URL="postgresql://username:password@ep-xxx-xxx.region.aws.neon.tech/drilling_data?sslmode=require"

# OpenAI API Key
OPENAI_API_KEY="sk-your-openai-key-here"
```

### 5. Run Database Migration

```bash
# Generate Prisma Client
npx prisma generate

# Create database tables
npx prisma db push

# Verify tables were created
npx prisma studio
```

### 6. Test the Application

```bash
npm run dev
```

Visit http://localhost:3000 - you should see the dashboard with mock wells loaded from NeonDB!

---

## NeonDB Features

✅ **Serverless PostgreSQL**: Auto-scales, pay-per-use  
✅ **Free Tier**: 0.5 GB storage, 100 hours/month compute  
✅ **Instant Branching**: Create database branches like Git  
✅ **Global**: Deploy in multiple regions  
✅ **Fast**: Optimized for serverless applications  

---

## Troubleshooting

### Error: "Can't reach database server"
- Check your internet connection
- Verify DATABASE_URL in `.env.local`
- Ensure connection string includes `?sslmode=require`

### Error: "Table doesn't exist"
```bash
npx prisma db push
```

### Need to reset database?
```bash
npx prisma migrate reset
```

---

## Database Schema

Our Prisma schema defines three tables:

### `wells`
- `id` (auto-increment)
- `name` (string)
- `depth` (float)
- `created_at` (timestamp)

### `well_data`
- `id` (auto-increment)
- `well_id` (foreign key → wells.id)
- `depth` (float)
- `sand`, `shal`, `ls`, `dol`, `dt`, `gr` (float, optional)
- `lithology` (string, optional)

### `uploaded_files`
- `id` (auto-increment)
- `filename` (string)
- `filepath` (string)
- `well_id` (foreign key → wells.id)
- `uploaded_at` (timestamp)

---

## Verifying in NeonDB Console

1. Go to https://console.neon.tech
2. Select your project
3. Click "SQL Editor"
4. Run:
   ```sql
   SELECT * FROM wells;
   SELECT * FROM well_data LIMIT 10;
   ```

---

## Production Deployment (Vercel)

1. Deploy to Vercel
2. Add environment variable in Vercel dashboard:
   - `DATABASE_URL` = your NeonDB connection string
   - `OPENAI_API_KEY` = your OpenAI key
3. Redeploy

NeonDB connection string works globally - no additional configuration needed!

---

## Alternative: Supabase

If you prefer Supabase:

1. Visit https://supabase.com
2. Create project
3. Go to Settings → Database
4. Copy "Connection string" (Pooler mode)
5. Update DATABASE_URL in `.env.local`
6. Run `npx prisma db push`

---

## Why NeonDB?

| Feature | NeonDB | Traditional PostgreSQL |
|---------|--------|----------------------|
| Setup Time | 2 minutes | Hours |
| Scaling | Auto | Manual |
| Cost (Free tier) | Yes | No cloud free tier |
| Serverless | Yes | No |
| Branching | Yes | No |
| Perfect for | Next.js, Vercel | Traditional servers |

---

## Next Steps

After NeonDB setup:
1. ✅ Database connected
2. ✅ Mock wells seeded
3. ⏭️ Upload Excel file to add real data
4. ⏭️ Deploy to Vercel with DATABASE_URL
5. ⏭️ Record demo video

**You now have a production-ready cloud PostgreSQL database!** 🎉

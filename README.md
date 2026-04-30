# PrepX IQ Dashboard

PrepX IQ Dashboard is a full-stack coaching analytics and management platform built with Next.js App Router, Tailwind CSS, Supabase authentication, and Prisma connected to PostgreSQL.

## Features

- Supabase Auth with email/password login
- Role-based access control for Admin, Teacher, Student
- Dashboard overview with analytics preview
- Student and batch management
- Attendance marking and reporting
- Test creation, result storage, and performance analytics
- Study materials organization
- Optional houses and leaderboard system

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a Supabase project and a database.

3. Copy `.env.example` to `.env` and fill in values:

   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `DATABASE_URL`

4. Generate Prisma client and push schema:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. Seed the database with sample data:

   ```bash
   npm run seed
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Visit `http://localhost:3000` and sign in.

## Supabase Notes

- Enable Email authentication in Supabase Auth settings.
- Configure `SITE_URL` to your development address.
- Create user accounts manually via Supabase or use the seeded sample data.

## Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `DATABASE_URL`

## Prisma Models

Key models are defined in `prisma/schema.prisma`:

- `User`
- `Student`
- `Batch`
- `Subject`
- `Test`
- `Result`
- `Attendance`
- `Material`

## Project Structure

- `/app` - Next.js App Router pages and API route handlers
- `/components` - UI components
- `/lib` - Supabase and Prisma utilities
- `/prisma` - schema and seed scripts
- `/types` - shared TypeScript types

## Notes

- All protected pages run through middleware to require authentication.
- API routes use server-side Supabase session validation and Prisma for database writes.

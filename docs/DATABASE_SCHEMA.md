# Database schema

The SQL migration defines profiles, departments, complaints, complaint images, assignments, status history and notifications. Complaints reference their reporter and contain coordinates, category, severity and status. History records transitions and notifications refer to the affected report. Seed data uses fictional identities and locations. See `supabase/migrations` and `supabase/seed.sql`.

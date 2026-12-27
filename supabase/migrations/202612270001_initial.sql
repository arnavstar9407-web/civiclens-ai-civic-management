create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  display_name text not null,
  role text not null default 'citizen' check (role in ('citizen', 'administrator')),
  created_at timestamptz not null default now()
);
create table public.departments (
  id bigint generated always as identity primary key,
  name text not null unique
);
create table public.complaints (
  id text primary key,
  reporter_id uuid references public.profiles(id),
  title text not null check (char_length(title) between 5 and 120),
  description text not null check (char_length(description) between 15 and 2000),
  category text not null check (category in ('Road damage','Garbage accumulation','Water leakage','Streetlight failure','Drainage problems','Public property damage','Other')),
  severity text not null check (severity in ('Low','Medium','High')),
  status text not null default 'Pending' check (status in ('Pending','In progress','Resolved')),
  location text not null,
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  contact text,
  created_at timestamptz not null default now()
);
create table public.complaint_images (
  id bigint generated always as identity primary key,
  complaint_id text not null references public.complaints(id) on delete cascade,
  storage_path text not null,
  created_at timestamptz not null default now()
);
create table public.complaint_assignments (
  complaint_id text primary key references public.complaints(id) on delete cascade,
  department_id bigint not null references public.departments(id),
  assigned_at timestamptz not null default now()
);
create table public.status_history (
  id bigint generated always as identity primary key,
  complaint_id text not null references public.complaints(id) on delete cascade,
  status text not null check (status in ('Pending','In progress','Resolved')),
  note text not null,
  created_at timestamptz not null default now()
);
create table public.notifications (
  id bigint generated always as identity primary key,
  profile_id uuid references public.profiles(id) on delete cascade,
  complaint_id text references public.complaints(id) on delete cascade,
  message text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index complaints_reporter_idx on public.complaints(reporter_id);
create index complaints_status_idx on public.complaints(status);
create index complaints_category_idx on public.complaints(category);
create index status_history_complaint_idx on public.status_history(complaint_id, created_at);
create index notifications_profile_idx on public.notifications(profile_id, created_at);
create index complaint_images_complaint_idx on public.complaint_images(complaint_id);

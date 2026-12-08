create table if not exists form_submissions (
  id uuid primary key default gen_random_uuid(),
  form_type text not null,
  source_path text,
  name text,
  email text,
  phone text,
  subject text,
  message text,
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'new' check (status in ('new', 'reviewed', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists idx_form_submissions_created_at on form_submissions(created_at desc);
create index if not exists idx_form_submissions_form_type on form_submissions(form_type);
create index if not exists idx_form_submissions_status on form_submissions(status);

alter table form_submissions enable row level security;

-- Form submissions: NO public read/write access. Service role key only via server API.
grant all privileges on table form_submissions to service_role;

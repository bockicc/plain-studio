-- Plain Studio contact inquiries
-- PostgreSQL / Neon-ready

create table if not exists contact_inquiries (
  id bigint generated always as identity primary key,
  full_name text not null,
  email text not null,
  inquiry_types jsonb not null,
  message text not null,
  locale text not null check (locale in ('sr', 'en')),
  delivery_status text not null default 'pending_mail'
    check (delivery_status in ('pending_mail', 'sent', 'failed')),
  created_at timestamptz not null default now()
);

create index if not exists contact_inquiries_created_at_idx
  on contact_inquiries (created_at desc);

create index if not exists contact_inquiries_delivery_status_idx
  on contact_inquiries (delivery_status);

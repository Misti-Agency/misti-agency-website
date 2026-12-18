-- ============================================================
-- MISTI AGENCY — 001_initial_schema.sql
-- ============================================================
create extension if not exists "pgcrypto";

-- 1. ROLES, PERMISSIONS & PROFILES (RBAC)
create table public.roles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, -- super_admin, admin, project_manager, content_editor, finance_manager, client
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

create table public.permissions (
  id uuid primary key default gen_random_uuid(),
  key text unique not null, -- e.g. pricing:write, refunds:approve, settings:write
  description text
);

create table public.role_permissions (
  role_id uuid not null references public.roles(id) on delete cascade,
  permission_id uuid not null references public.permissions(id) on delete cascade,
  primary key (role_id, permission_id)
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role_id uuid references public.roles(id),
  full_name text not null default '',
  email text unique not null,
  phone text,
  company_name text,
  country text default 'India',
  avatar_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.has_permission(uid uuid, perm_key text)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles p
    join public.roles r on r.id = p.role_id
    left join public.role_permissions rp on rp.role_id = r.id
    left join public.permissions perm on perm.id = rp.permission_id
    where p.id = uid
      and p.is_active = true
      and (r.slug = 'super_admin' or perm.key = perm_key)
  );
$$;

-- 2. SERVICES & PRICING
create table public.service_categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  short_description text not null,
  description text not null,
  icon text not null default 'Code2',
  sort_order int not null default 0,
  is_active boolean not null default true,
  meta_title text,
  meta_description text,
  created_at timestamptz not null default now()
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.service_categories(id) on delete cascade,
  slug text unique not null,
  title text not null,
  summary text not null,
  description text not null,
  features jsonb not null default '[]'::jsonb,
  benefits jsonb not null default '[]'::jsonb,
  process_steps jsonb not null default '[]'::jsonb,
  deliverables jsonb not null default '[]'::jsonb,
  sort_order int not null default 0,
  is_active boolean not null default true,
  meta_title text,
  meta_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.service_faqs (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services(id) on delete cascade,
  question text not null,
  answer text not null,
  sort_order int not null default 0
);

create table public.pricing_plans (
  id uuid primary key default gen_random_uuid(),
  service_id uuid references public.services(id) on delete set null,
  slug text unique not null,
  name text not null,
  tier text not null check (tier in ('starter', 'professional', 'enterprise', 'custom')),
  billing_cycle text not null check (billing_cycle in ('one_time', 'monthly', 'yearly', 'custom')),
  currency_code text not null default 'INR',
  price_minor bigint not null default 0 check (price_minor >= 0),
  description text not null default '',
  features jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  discount_type text not null check (discount_type in ('percentage', 'flat')),
  discount_value bigint not null check (discount_value > 0),
  min_order_minor bigint not null default 0,
  max_redemptions int,
  redemptions_count int not null default 0,
  starts_at timestamptz,
  expires_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 3. ORDERS, PAYMENTS, WEBHOOKS, REFUNDS & INVOICES
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  client_id uuid not null references public.profiles(id) on delete restrict,
  plan_id uuid references public.pricing_plans(id) on delete set null,
  coupon_id uuid references public.coupons(id) on delete set null,
  currency_code text not null default 'INR',
  subtotal_minor bigint not null check (subtotal_minor >= 0),
  discount_minor bigint not null default 0 check (discount_minor >= 0),
  tax_minor bigint not null default 0 check (tax_minor >= 0),
  gateway_fee_minor bigint not null default 0 check (gateway_fee_minor >= 0),
  total_minor bigint not null check (total_minor >= 0),
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'cancelled', 'refunded', 'partially_refunded')),
  idempotency_key text unique not null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  client_id uuid not null references public.profiles(id) on delete restrict,
  provider text not null default 'razorpay',
  mode text not null default 'test' check (mode in ('test', 'live')),
  provider_order_id text unique not null,
  provider_payment_id text unique,
  provider_signature text,
  method text, -- upi, card, netbanking, wallet
  currency_code text not null default 'INR',
  amount_minor bigint not null,
  gateway_fee_minor bigint not null default 0,
  status text not null default 'created' check (status in ('created', 'authorized', 'captured', 'failed', 'refunded')),
  failure_reason text,
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.payment_webhook_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null default 'razorpay',
  event_id text unique not null,
  event_type text not null,
  payload jsonb not null,
  processed_at timestamptz not null default now()
);

create table public.refunds (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid not null references public.payments(id) on delete restrict,
  order_id uuid not null references public.orders(id) on delete restrict,
  provider_refund_id text unique,
  amount_minor bigint not null check (amount_minor > 0),
  reason text not null,
  status text not null default 'pending' check (status in ('pending', 'processed', 'failed')),
  initiated_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  invoice_number text unique not null,
  order_id uuid unique not null references public.orders(id) on delete restrict,
  client_id uuid not null references public.profiles(id) on delete restrict,
  issued_at timestamptz not null default now(),
  due_at timestamptz,
  status text not null default 'paid' check (status in ('draft', 'issued', 'paid', 'void')),
  billing_snapshot jsonb not null default '{}'::jsonb,
  pdf_storage_path text
);

-- 4. CLIENT PROJECTS, SUPPORT & NOTIFICATIONS
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete restrict,
  order_id uuid references public.orders(id) on delete set null,
  title text not null,
  service_category text,
  description text,
  status text not null default 'onboarding' check (status in ('onboarding', 'in_progress', 'review', 'completed', 'on_hold', 'cancelled')),
  progress_percent int not null default 0 check (progress_percent between 0 and 100),
  start_date date,
  target_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.project_milestones (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  description text,
  status text not null default 'pending' check (status in ('pending', 'in_progress', 'completed')),
  due_date date,
  sort_order int not null default 0
);

create table public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  subject text not null,
  message text not null,
  priority text not null default 'normal' check (priority in ('low', 'normal', 'high', 'urgent')),
  status text not null default 'open' check (status in ('open', 'in_progress', 'resolved', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  link text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- 5. PORTFOLIO, TESTIMONIALS, INQUIRIES, BLOG & SETTINGS
create table public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null check (category in ('website', 'software', 'mobile_app', 'game', 'ai', 'design')),
  summary text not null,
  case_study_md text not null default '',
  technologies text[] not null default '{}',
  cover_image_url text,
  gallery_urls text[] not null default '{}',
  live_demo_url text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  verified_client_id uuid references public.profiles(id) on delete set null,
  author_name text not null,
  author_role text,
  company_name text,
  quote text not null,
  rating int check (rating between 1 and 5),
  status text not null default 'pending' check (status in ('pending', 'published', 'rejected')),
  created_at timestamptz not null default now()
);

create table public.project_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  country text not null,
  phone text,
  required_service text not null,
  description text not null,
  budget_range text not null,
  expected_timeline text not null,
  reference_links text,
  status text not null default 'new' check (status in ('new', 'reviewing', 'quoted', 'converted', 'closed')),
  internal_notes text,
  converted_project_id uuid references public.projects(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'unread' check (status in ('unread', 'read', 'replied', 'archived')),
  created_at timestamptz not null default now()
);

create table public.blog_categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null
);

create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.blog_categories(id) on delete set null,
  author_id uuid references public.profiles(id) on delete set null,
  slug text unique not null,
  title text not null,
  excerpt text not null,
  content_md text not null,
  cover_image_url text,
  meta_title text,
  meta_description text,
  canonical_url text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.site_faqs (
  id uuid primary key default gen_random_uuid(),
  category text not null default 'General',
  question text not null,
  answer text not null,
  sort_order int not null default 0,
  is_active boolean not null default true
);

create table public.careers_openings (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  department text not null,
  location text not null default 'Remote / India',
  employment_type text not null default 'Full-time',
  description_md text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  is_public boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  resource_type text not null,
  resource_id text,
  before_json jsonb,
  after_json jsonb,
  ip_address text,
  created_at timestamptz not null default now()
);

-- INDEXES
create index idx_orders_client on public.orders(client_id);
create index idx_payments_order on public.payments(order_id);
create index idx_projects_client on public.projects(client_id);
create index idx_blog_status_published on public.blog_posts(status, published_at desc);
create index idx_portfolio_status_category on public.portfolio_projects(status, category);
create index idx_audit_logs_created on public.audit_logs(created_at desc);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================
alter table public.profiles enable row level security;
alter table public.service_categories enable row level security;
alter table public.services enable row level security;
alter table public.service_faqs enable row level security;
alter table public.pricing_plans enable row level security;
alter table public.coupons enable row level security;
alter table public.orders enable row level security;
alter table public.payments enable row level security;
alter table public.payment_webhook_events enable row level security;
alter table public.refunds enable row level security;
alter table public.invoices enable row level security;
alter table public.projects enable row level security;
alter table public.project_milestones enable row level security;
alter table public.support_tickets enable row level security;
alter table public.notifications enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.testimonials enable row level security;
alter table public.project_inquiries enable row level security;
alter table public.contact_messages enable row level security;
alter table public.blog_categories enable row level security;
alter table public.blog_posts enable row level security;
alter table public.site_faqs enable row level security;
alter table public.careers_openings enable row level security;
alter table public.site_settings enable row level security;
alter table public.audit_logs enable row level security;

-- Public Read Policies (Published / Active only)
create policy "Public read active service categories" on public.service_categories for select using (is_active = true);
create policy "Public read active services" on public.services for select using (is_active = true);
create policy "Public read service faqs" on public.service_faqs for select using (true);
create policy "Public read active pricing" on public.pricing_plans for select using (is_active = true);
create policy "Public read published portfolio" on public.portfolio_projects for select using (status = 'published');
create policy "Public read published testimonials" on public.testimonials for select using (status = 'published');
create policy "Public read published blog" on public.blog_posts for select using (status = 'published');
create policy "Public read blog categories" on public.blog_categories for select using (true);
create policy "Public read active faqs" on public.site_faqs for select using (is_active = true);
create policy "Public read active careers" on public.careers_openings for select using (is_active = true);
create policy "Public read public settings" on public.site_settings for select using (is_public = true);

-- Client Self-Isolation Policies
create policy "Users view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Clients view own orders" on public.orders for select using (auth.uid() = client_id);
create policy "Clients view own payments" on public.payments for select using (auth.uid() = client_id);
create policy "Clients view own invoices" on public.invoices for select using (auth.uid() = client_id);
create policy "Clients view own projects" on public.projects for select using (auth.uid() = client_id);
create policy "Clients view own milestones" on public.project_milestones for select using (
  exists (select 1 from public.projects pr where pr.id = project_id and pr.client_id = auth.uid())
);
create policy "Clients manage own support tickets" on public.support_tickets for all using (auth.uid() = client_id) with check (auth.uid() = client_id);
create policy "Clients view own notifications" on public.notifications for select using (auth.uid() = user_id);
create policy "Clients mark own notifications read" on public.notifications for update using (auth.uid() = user_id);

-- Initial Roles & 7 Service Pillars Seed
insert into public.roles (slug, name, description) values
  ('super_admin', 'Super Admin', 'Full system access'),
  ('admin', 'Administrator', 'Manage agency operations and CMS'),
  ('project_manager', 'Project Manager', 'Manage projects, milestones, and clients'),
  ('content_editor', 'Content Editor', 'Manage blog, portfolio, and FAQs'),
  ('finance_manager', 'Finance Manager', 'Manage orders, invoices, and refunds'),
  ('client', 'Client', 'Access own projects, orders, and invoices')
on conflict (slug) do nothing;

insert into public.service_categories (slug, name, short_description, description, icon, sort_order) values
  ('game-development', 'Game Development', '2D, 3D, Android, browser, and custom games with refined UI/UX.', 'End-to-end game engineering from concept and gameplay mechanics to cross-platform deployment.', 'Gamepad2', 1),
  ('website-development', 'Website Development', 'Corporate websites, e-commerce platforms, and custom web applications.', 'High-performance, SEO-engineered web platforms built on modern architectures.', 'Globe', 2),
  ('software-development', 'Software Development', 'Custom business software, management systems, and enterprise automation.', 'Reliable desktop and enterprise software systems tailored to your workflows.', 'Cpu', 3),
  ('app-development', 'App Development', 'Android, business, utility, and custom mobile applications.', 'Fast, secure mobile apps designed for smooth performance and scalability.', 'Smartphone', 4),
  ('ai-automation', 'AI & Automation', 'AI-powered apps, chatbots, workflow automation, and custom AI tools.', 'Practical AI integrations that streamline operations and reduce manual work.', 'Bot', 5),
  ('design-branding', 'Design & Branding', 'UI/UX design, logos, brand identity, graphics, and social creatives.', 'Cohesive, corporate-grade visual systems that build lasting brand trust.', 'Palette', 6),
  ('digital-marketing', 'Digital Marketing', 'Social media management, content creation, and digital growth solutions.', 'Data-informed digital marketing strategies built for measurable brand growth.', 'TrendingUp', 7)
on conflict (slug) do nothing;
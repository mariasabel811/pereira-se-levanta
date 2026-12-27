-- 1. FRASES MOTIVACIONALES DEL DÍA
create table if not exists public.frases_diarias (
  id uuid default gen_random_uuid() primary key,
  texto text not null,
  activa boolean default true,
  orden integer not null default 0,
  created_at timestamptz default now()
);

-- 2. ETAPAS DE LA RECONSTRUCCIÓN (Barra de progreso por hitos)
create table if not exists public.etapas_sueno (
  id uuid default gen_random_uuid() primary key,
  orden integer not null,
  titulo text not null,
  estado text not null default 'pendiente' check (estado in ('pendiente', 'en_progreso', 'cumplida')),
  foto_url text,
  fecha_cumplida date,
  created_at timestamptz default now()
);

-- 3. INGRESOS (Aportes - Sin nombres de donantes por diseño)
create table if not exists public.ingresos (
  id uuid default gen_random_uuid() primary key,
  fecha date not null default current_date,
  monto bigint not null check (monto > 0),
  referencia text,
  created_at timestamptz default now()
);

-- 4. GASTOS (Facturas y abonos de créditos de reconstrucción en Pereira + soporte)
create table if not exists public.gastos (
  id uuid default gen_random_uuid() primary key,
  fecha date not null default current_date,
  que_se_compro text not null,
  negocio_pereira text not null,
  valor bigint not null check (valor > 0),
  factura_url text,
  etapa_id uuid references public.etapas_sueno(id) on delete set null,
  created_at timestamptz default now()
);

-- 5. FOTOS ANTES Y DESPUÉS
create table if not exists public.antes_despues (
  id uuid default gen_random_uuid() primary key,
  titulo_corto text,
  foto_antes_url text not null,
  foto_despues_url text not null,
  orden integer not null default 0,
  created_at timestamptz default now()
);

-- 6. PATROCINADORES
create table if not exists public.patrocinadores (
  id uuid default gen_random_uuid() primary key,
  nombre text not null,
  logo_url text not null,
  orden integer not null default 0,
  activo boolean default true,
  created_at timestamptz default now()
);

-- 7. EVENTOS ANÓNIMOS DE LA PÁGINA (sin PII: solo tipo y dispositivo)
create table if not exists public.eventos_pagina (
  id uuid default gen_random_uuid() primary key,
  tipo text not null check (tipo in ('visita', 'copiar_cuenta', 'copiar_llave', 'copiar_cc', 'ver_qr')),
  dispositivo text not null check (dispositivo in ('movil', 'escritorio', 'desconocido')),
  created_at timestamptz default now()
);

-- ==========================================
-- SEGURIDAD: RLS (Público lee el contenido; eventos_pagina solo admite INSERT)
-- ==========================================
alter table public.frases_diarias enable row level security;
alter table public.etapas_sueno enable row level security;
alter table public.ingresos enable row level security;
alter table public.gastos enable row level security;
alter table public.antes_despues enable row level security;
alter table public.patrocinadores enable row level security;
alter table public.eventos_pagina enable row level security;

drop policy if exists "Lectura publica frases" on public.frases_diarias;
create policy "Lectura publica frases" on public.frases_diarias for select using (true);

drop policy if exists "Lectura publica etapas" on public.etapas_sueno;
create policy "Lectura publica etapas" on public.etapas_sueno for select using (true);

drop policy if exists "Lectura publica ingresos" on public.ingresos;
create policy "Lectura publica ingresos" on public.ingresos for select using (true);

drop policy if exists "Lectura publica gastos" on public.gastos;
create policy "Lectura publica gastos" on public.gastos for select using (true);

drop policy if exists "Lectura publica antes_despues" on public.antes_despues;
create policy "Lectura publica antes_despues" on public.antes_despues for select using (true);

drop policy if exists "Lectura publica patrocinadores" on public.patrocinadores;
create policy "Lectura publica patrocinadores" on public.patrocinadores for select using (true);

drop policy if exists "Insercion publica eventos" on public.eventos_pagina;
create policy "Insercion publica eventos"
  on public.eventos_pagina
  for insert
  to anon, authenticated
  with check (
    tipo in ('visita', 'copiar_cuenta', 'copiar_llave', 'copiar_cc', 'ver_qr')
    and dispositivo in ('movil', 'escritorio', 'desconocido')
  );

grant insert on public.eventos_pagina to anon, authenticated;

-- ==========================================
-- VISTA SEGURA PARA RESUMEN DE CIFRAS
-- ==========================================
create or replace view public.resumen_cifras
with (security_invoker = true) as
select
  coalesce((select sum(monto) from public.ingresos), 0) as total_recolectado,
  coalesce((select sum(valor) from public.gastos), 0) as total_gastado,
  coalesce((select sum(monto) from public.ingresos), 0) - coalesce((select sum(valor) from public.gastos), 0) as disponible,
  coalesce((select count(distinct lower(trim(negocio_pereira))) from public.gastos), 0) as negocios_beneficiados;

grant select on public.resumen_cifras to anon, authenticated;

-- ==========================================
-- ÍNDICES RECOMENDADOS
-- ==========================================
create index if not exists idx_gastos_fecha on public.gastos (fecha desc);
create index if not exists idx_etapas_orden on public.etapas_sueno (orden);
create index if not exists idx_antes_despues_orden on public.antes_despues (orden);
create index if not exists idx_patrocinadores_orden on public.patrocinadores (orden);

-- ==========================================
-- STORAGE: BUCKET PÚBLICO "fotos" (SOLO LECTURA PÚBLICA)
-- ==========================================
insert into storage.buckets (id, name, public)
values ('fotos', 'fotos', true)
on conflict (id) do update set public = true;

drop policy if exists "Lectura publica bucket fotos" on storage.objects;
create policy "Lectura publica bucket fotos"
on storage.objects for select
using (bucket_id = 'fotos');

-- ==========================================
-- DATOS DE EJEMPLO INICIALES (reemplazables por datos reales)
-- ==========================================
insert into public.frases_diarias (texto, activa, orden) values
  ('Todos hemos tenido un terremoto por dentro. Hoy nos levantamos juntos.', true, 1),
  ('Cuando el Taller TMG vuelve a abrir, gana toda Pereira.', true, 2),
  ('Cada aporte cierra un compromiso de la reconstrucción y deja al taller más cerca de quedar en paz.', true, 3),
  ('Queremos terminar de levantarnos, con honestidad y gratitud.', true, 4),
  ('Lo bonito de caer acompañado es descubrir cuántas manos te sostienen.', true, 5);

insert into public.etapas_sueno (orden, titulo, estado, foto_url, fecha_cumplida) values
  (1, 'Limpieza de escombros', 'cumplida', 'https://pzalrrnsjhgouobgdprb.supabase.co/storage/v1/object/public/fotos/obra-escombros.jpg', '2026-08-22'),
  (2, 'Techo nuevo y estructura', 'cumplida', 'https://pzalrrnsjhgouobgdprb.supabase.co/storage/v1/object/public/fotos/obra-techo-nuevo.jpg', '2026-09-18'),
  (3, 'Piso epóxico y bahías', 'cumplida', 'https://pzalrrnsjhgouobgdprb.supabase.co/storage/v1/object/public/fotos/despues-taller-bahias.jpg', '2026-10-25'),
  (4, 'Adecuación eléctrica e iluminación', 'cumplida', 'https://pzalrrnsjhgouobgdprb.supabase.co/storage/v1/object/public/fotos/despues-luces-hexagonales.jpg', '2026-11-20'),
  (5, 'Cierre de créditos de reconstrucción', 'en_progreso', 'https://pzalrrnsjhgouobgdprb.supabase.co/storage/v1/object/public/fotos/obra-equipo-animo.jpg', null),
  (6, 'Taller TMG libre de deudas del sismo', 'pendiente', 'https://pzalrrnsjhgouobgdprb.supabase.co/storage/v1/object/public/fotos/ev-tesla-taller.jpg', null);

-- ingresos y gastos arrancan vacíos: la campaña empieza en $0 hasta el primer aporte real.

insert into public.antes_despues (titulo_corto, foto_antes_url, foto_despues_url, orden) values
  ('El taller tras el sismo vs. hoy en marcha', 'https://pzalrrnsjhgouobgdprb.supabase.co/storage/v1/object/public/fotos/antes-colapso-1.jpg', 'https://pzalrrnsjhgouobgdprb.supabase.co/storage/v1/object/public/fotos/despues-taller-bahias.jpg', 1),
  ('La fachada afectada vs. el taller en pie', 'https://pzalrrnsjhgouobgdprb.supabase.co/storage/v1/object/public/fotos/antes-fachada-sismo.jpg', 'https://pzalrrnsjhgouobgdprb.supabase.co/storage/v1/object/public/fotos/exterior-contraste.jpg', 2);

insert into public.patrocinadores (nombre, logo_url, orden, activo) values
  ('Pintuley', 'https://pzalrrnsjhgouobgdprb.supabase.co/storage/v1/object/public/fotos/logo-pintuley.png', 1, true),
  ('Pintu EV', 'https://pzalrrnsjhgouobgdprb.supabase.co/storage/v1/object/public/fotos/logo-pintu-ev.png', 2, true);

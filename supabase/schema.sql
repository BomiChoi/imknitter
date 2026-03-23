-- 바늘 테이블
create table needles (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  type text not null check (type in ('대바늘', '코바늘', '양쪽바늘', '장갑바늘', '기타')),
  size text not null,
  brand text,
  material text,
  memo text,
  photos text[],
  price integer,
  purchase_link text,
  is_favorite boolean default false,
  is_wishlist boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 실 테이블
create table yarns (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  brand text,
  thickness text check (thickness in ('레이스', '핑거링', 'DK', '아란', '벌키', '점보', '기타')),
  color text,
  material text,
  usage text,
  weight_gram integer,
  length_meter integer,
  memo text,
  photos text[],
  price integer,
  purchase_link text,
  is_favorite boolean default false,
  is_wishlist boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 부자재 테이블
create table accessories (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  type text not null check (type in ('단수링', '돗바늘', '줄자', '가위', '단추', '지퍼', '기타')),
  memo text,
  photos text[],
  price integer,
  purchase_link text,
  is_favorite boolean default false,
  is_wishlist boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 도안 테이블
create table patterns (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  designer text,
  category text,
  difficulty text,
  yarn_weight text,
  needle_size text,
  memo text,
  photos text[],
  price integer,
  purchase_link text,
  is_favorite boolean default false,
  is_wishlist boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 프로젝트 테이블
create table projects (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  status text not null default '계획중' check (status in ('계획중', '진행중', '완성', '보류')),
  pattern_id uuid references patterns(id) on delete set null,
  start_date date,
  end_date date,
  memo text,
  photos text[],
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 사이트 바로가기 테이블
create table knitting_links (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  url text not null,
  description text,
  category text,
  created_at timestamptz default now()
);

-- RLS (Row Level Security) 활성화
alter table needles enable row level security;
alter table yarns enable row level security;
alter table accessories enable row level security;
alter table patterns enable row level security;
alter table projects enable row level security;
alter table knitting_links enable row level security;

-- RLS 정책: 본인 데이터만 접근 가능
create policy "needles: 본인 데이터만" on needles using (auth.uid() = user_id);
create policy "yarns: 본인 데이터만" on yarns using (auth.uid() = user_id);
create policy "accessories: 본인 데이터만" on accessories using (auth.uid() = user_id);
create policy "patterns: 본인 데이터만" on patterns using (auth.uid() = user_id);
create policy "projects: 본인 데이터만" on projects using (auth.uid() = user_id);
create policy "knitting_links: 본인 데이터만" on knitting_links using (auth.uid() = user_id);

-- updated_at 자동 업데이트 함수
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- updated_at 트리거 적용
create trigger needles_updated_at before update on needles for each row execute function update_updated_at();
create trigger yarns_updated_at before update on yarns for each row execute function update_updated_at();
create trigger accessories_updated_at before update on accessories for each row execute function update_updated_at();
create trigger patterns_updated_at before update on patterns for each row execute function update_updated_at();
create trigger projects_updated_at before update on projects for each row execute function update_updated_at();

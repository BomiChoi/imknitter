# 아임니터 (imknitter)

보유중인 뜨개용품 목록을 관리하고, 프로젝트 진행상황을 기록하는 웹 어플리케이션입니다.

## 기능

- **로그인** : 이메일, 구글, 카카오 소셜 로그인
- **바늘 관리** : 종류, 호수별 정리 / 메모, 사진, 가격, 구매처 링크
- **실 관리** : 굵기, 색상, 소재, 용도별 정리
- **부자재 관리** : 종류별 정리
- **도안 관리** : 즐겨찾기, 위시리스트
- **프로젝트 관리** : 진행상태 (계획중/진행중/완성/보류), 메모, 사진
- **사이트 바로가기** : 자주 방문하는 뜨개 사이트 모음

## 기술 스택

- **Frontend**: Next.js 16, React 19, Tailwind CSS 4
- **Backend**: Supabase (Auth + PostgreSQL)
- **배포**: Vercel

## 시작하기

### 1. 환경변수 설정

`.env.local` 파일에 Supabase 프로젝트 정보를 입력하세요:

```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 2. Supabase DB 스키마 적용

`supabase/schema.sql` 파일을 Supabase SQL Editor에서 실행하세요.

### 3. Supabase Auth 설정

- 이메일 인증 활성화
- Google OAuth 설정
- Kakao OAuth 설정
- Redirect URL: `http://localhost:3000/auth/callback` (개발) / `https://your-domain.com/auth/callback` (운영)

### 4. 개발 서버 실행

```bash
npm install
npm run dev
```

## 프로젝트 구조

```
app/
  (auth)/login, signup    # 로그인/회원가입 페이지
  (main)/                 # 인증 필요 페이지
    dashboard/            # 대시보드
    supplies/needles/     # 바늘 관리
    supplies/yarn/        # 실 관리
    supplies/accessories/ # 부자재 관리
    patterns/             # 도안 관리
    projects/             # 프로젝트 관리
    links/                # 사이트 바로가기
  auth/callback/          # OAuth 콜백
lib/
  supabase/               # Supabase 클라이언트
  types/                  # TypeScript 타입 정의
components/
  nav/                    # 네비게이션 컴포넌트
supabase/
  schema.sql              # DB 스키마
```

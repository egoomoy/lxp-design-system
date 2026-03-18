# 디자인 시스템 조합기 — 설계 문서

## 개요

컴포넌트를 블록 단위로 조합하여 React 코드를 자동 생성하는 디자인 시스템.
교육/동영상 사이트(인프런 레퍼런스) 테마로 20개 UI 컴포넌트를 제공하고,
블록 조립형 조합기 + 컴포넌트 카탈로그를 단일 앱으로 구성한다.

## 기술 스택

- **Vite** — 빌드/개발 서버
- **React 18** — UI 렌더링
- **TypeScript** — 타입 안전성
- **Tailwind CSS** — 유틸리티 스타일링
- **shadcn/ui** — 기본 UI 컴포넌트 (Button, Input, Select, Dialog 등)
- **Zustand** — 상태 관리
- **FSD (Feature-Sliced Design)** — 디렉토리 구조

## 아키텍처: 단일 앱 + 컴포넌트 레지스트리

모노레포의 복잡성 없이, 레지스트리 패턴으로 컴포넌트를 중앙 관리한다.
컴포넌트 추가 시 레지스트리에 등록만 하면 조합기/카탈로그에 자동 반영.

## 프로젝트 구조 (FSD)

```
src/
├── app/                    # 진입점, 라우팅, 글로벌 스타일
│   ├── routes/
│   ├── providers/
│   └── styles/
├── pages/
│   ├── combinator/         # 블록 조합기 페이지
│   ├── catalog/            # 컴포넌트 카탈로그 페이지
│   └── preview/            # 미리보기 페이지
├── widgets/
│   ├── gnb/
│   ├── footer/
│   └── code-viewer/
├── features/
│   ├── block-manager/      # 블록 추가/삭제/재정렬
│   ├── code-generator/     # 코드 생성 로직
│   └── prop-editor/        # props 편집 폼 자동 생성
├── entities/
│   └── component-registry/ # 컴포넌트 레지스트리 (핵심)
├── shared/
│   ├── ui/                 # shadcn 기반 기본 컴포넌트
│   ├── lib/
│   └── config/
└── components/             # 20개 도메인 컴포넌트
    ├── hero-banner/
    ├── course-card/
    └── ...
```

## 컴포넌트 레지스트리

### 메타데이터 타입

```typescript
interface ComponentMeta {
  id: string;                    // 'course-card'
  name: string;                  // '강의 카드'
  category: ComponentCategory;   // 'hero' | 'navigation' | 'content' | 'media' | 'feedback' | 'general'
  description: string;
  thumbnail: string;
  importPath: string;            // '@/components/course-card'
  exportName: string;            // 'CourseCard'
  props: PropDefinition[];
  component: React.ComponentType;
}

// defaultProps는 별도로 두지 않는다. props[].defaultValue가 유일한 기본값 소스.
// 블록 추가 시 props[].defaultValue로 초기 props를 생성한다.
// 코드 생성 시 defaultValue와 동일한 값은 생략하여 깔끔한 출력을 만든다.

type PropType = 'text' | 'number' | 'select' | 'boolean' | 'image' | 'richtext' | 'array' | 'object';

interface PropDefinition {
  name: string;
  label: string;
  type: PropType;
  required: boolean;
  defaultValue: unknown;
  options?: { label: string; value: string }[];  // select일 때
  itemSchema?: PropDefinition[];                 // array일 때 — 아이템 내부 필드 정의
  fields?: PropDefinition[];                     // object일 때 — 하위 필드 정의
}
```

### 등록 방식

각 컴포넌트가 자신의 `index.ts`에서 레지스트리에 등록한다.

```typescript
// components/course-card/index.ts
import { registry } from '@/entities/component-registry';
import { CourseCard } from './CourseCard';

registry.register({
  id: 'course-card',
  name: '강의 카드',
  category: 'content',
  description: '강의 썸네일, 제목, 강사, 가격을 표시하는 카드',
  thumbnail: '/thumbnails/course-card.png',
  props: [
    { name: 'title', label: '강의 제목', type: 'text', required: true, defaultValue: '강의 제목' },
    { name: 'instructor', label: '강사명', type: 'text', required: true, defaultValue: '강사' },
    { name: 'price', label: '가격', type: 'number', required: false, defaultValue: 0 },
    { name: 'thumbnail', label: '썸네일', type: 'image', required: false, defaultValue: '/placeholder.png' },
  ],
  importPath: '@/components/course-card',
  exportName: 'CourseCard',
  component: CourseCard,
});
```

### 레지스트리 API

- `registry.getAll()` — 전체 컴포넌트 목록
- `registry.getByCategory(category)` — 카테고리별 필터링
- `registry.getById(id)` — 단일 조회
- `registry.getCategories()` — 카테고리 목록

## 블록 조합기

### 레이아웃

3-패널 구조:
- **왼쪽:** 카테고리별 블록 목록 (레지스트리에서 자동 생성)
- **가운데:** 캔버스 — Row 기반으로 블록이 쌓이고, 행별로 N열 배치 가능
- **오른쪽:** 선택한 블록의 props 편집기 + 코드 미리보기

### 데이터 모델 (Row > Column > Block)

```typescript
interface Row {
  id: string;
  columns: Column[];
  columnRatios: number[];  // [1] | [1,1,1] | [2,1]
  // 불변식: columnRatios.length === columns.length (항상 동기화)
}

interface Column {
  id: string;
  block: Block | null;
}

interface Block {
  id: string;
  componentId: string;     // 레지스트리 ID
  props: Record<string, unknown>;
}
```

### Zustand Store

```typescript
interface CombinatorState {
  rows: Row[];
  selectedBlockId: string | null;
  addRow: (columnCount?: number) => void;
  addColumn: (rowId: string) => void;
  removeColumn: (rowId: string, colId: string) => void;
  setBlock: (colId: string, componentId: string) => void;
  updateProps: (blockId: string, props: Record<string, unknown>) => void;
  moveRow: (rowId: string, direction: 'up' | 'down') => void;
  setColumnRatios: (rowId: string, ratios: number[]) => void;
  removeRow: (rowId: string) => void;
  clearBlock: (colId: string) => void;
}
```

### 동작 흐름

1. 왼쪽 블록 목록에서 컴포넌트 클릭 → 새 Row로 캔버스에 추가
2. Row 내에서 "+ 열 추가"로 N열 구성 가능
3. 캔버스에서 블록 클릭 → 오른쪽 props 편집기 표시
4. props 수정 → 미리보기 실시간 반영
5. Row 단위로 ↑↓ 이동, ✕ 삭제, 열 비율 조정

## 코드 생성

레지스트리 메타데이터 + 조합기 상태로 React JSX를 생성한다.

### 생성 규칙

- 최상위: `<main className="flex flex-col gap-16">`
- 각 Row: `<section>`으로 래핑
- 1열 Row: 컴포넌트를 바로 출력
- N열 Row: `<section className="grid grid-cols-[비율]">` 사용
- 인라인 style 대신 Tailwind 클래스 사용
- 불필요한 `<div>` 래퍼 제거

### 생성 예시

```tsx
import { HeroBanner } from '@/components/hero-banner';
import { CourseCard } from '@/components/course-card';
import { VideoPlayer } from '@/components/video-player';
import { CurriculumList } from '@/components/curriculum-list';

export default function Page() {
  return (
    <main className="flex flex-col gap-16">
      <section>
        <HeroBanner
          title="프론트엔드 완전 정복"
          subtitle="React부터 배포까지 한 번에"
          ctaText="수강 신청"
          bgStyle="gradient"
        />
      </section>
      <section className="grid grid-cols-3 gap-6">
        <CourseCard title="React 기초" instructor="김개발" price={33000} />
        <CourseCard title="TypeScript 마스터" instructor="박타입" price={44000} />
        <CourseCard title="Next.js 실전" instructor="이넥스트" price={55000} />
      </section>
      <section className="grid grid-cols-[2fr_1fr] gap-6">
        <VideoPlayer src="/video/intro.mp4" />
        <CurriculumList sections={[...]} />
      </section>
    </main>
  );
}
```

## 컴포넌트 카탈로그

카탈로그는 조합기와 동일한 앱 내 `/catalog` 라우트로 제공된다.
RFC의 "프로젝트와 별개로 사용" 요구사항은 카탈로그 페이지가 조합기 상태에 의존하지 않고
독립적으로 동작하는 것으로 충족한다. 카탈로그 URL을 직접 접근해도 완전히 동작한다.

### Code 탭 출력 형식

카탈로그의 Code 탭은 단일 컴포넌트 사용 예시를 보여준다:
- import 문 + JSX 스니펫 (현재 props 값 반영)
- defaultValue와 동일한 props는 생략
- 코드 생성기의 per-component 로직을 재사용

### 레이아웃

- **왼쪽:** 카테고리별 컴포넌트 트리 + 검색
- **가운데 상단:** 컴포넌트 실시간 미리보기
- **가운데 하단:** Props / Code 탭 (코드 복사)
- **오른쪽:** Props Playground — 값 변경 시 미리보기 + 코드 실시간 반영

### 레지스트리 재사용

조합기와 카탈로그 모두 동일한 레지스트리와 prop-editor를 사용한다.
카탈로그는 `registry.getAll()`로 컴포넌트 트리를 생성하고,
`PropDefinition[]`으로 Props Playground 폼을 자동 렌더링한다.

## 20개 컴포넌트 목록

### Hero (2개)
1. **HeroBanner** — 메인 배너, CTA 버튼
2. **CategoryHero** — 카테고리 상단 소개 영역

### Navigation (3개)
3. **CategoryNav** — 카테고리 탭/필터 바
4. **Breadcrumb** — 경로 표시
5. **Pagination** — 페이지네이션

### Content (6개)
6. **CourseCard** — 강의 카드 (썸네일, 제목, 가격)
7. **CourseCardGrid** — 강의 카드 그리드 래퍼
8. **CourseDetail** — 강의 상세 정보 (설명, 난이도, 시간)
9. **InstructorProfile** — 강사 프로필 카드
10. **CurriculumList** — 섹션/챕터 아코디언
11. **PricingCard** — 가격/플랜 카드

### Media (3개)
12. **VideoPlayer** — 동영상 플레이어
13. **VideoPlaylist** — 재생목록 사이드바
14. **ImageGallery** — 이미지 갤러리/캐러셀

### Feedback (3개)
15. **ReviewList** — 수강 리뷰 목록 (별점)
16. **RatingOverview** — 평점 요약 (평균, 분포)
17. **FAQ** — 자주 묻는 질문 아코디언

### General (3개)
18. **StatsBar** — 숫자 통계 (수강생, 강의수 등)
19. **CTABanner** — 행동 유도 배너
20. **Newsletter** — 이메일 구독 폼

## 기본 레이아웃

- **GNB:** 로고, 메뉴(조합기/카탈로그), 프로필
- **메인 영역:** 라우팅에 따라 조합기 또는 카탈로그 페이지
- **Footer:** 로고, 연락처

## 사용자

- 개발자: 컴포넌트 조합 → 코드 복사 → 프로젝트에 적용
- 디자이너/기획자: 블록 조합으로 페이지 구성 → 결과를 개발자에게 전달

## 범위 한정

- 순수 프론트엔드, 더미 데이터로 동작
- 백엔드 연동 없음 (저장/인증 없음)
- 코드 출력은 복사 가능한 코드 뷰어

## v1 범위 외 (향후 고려)

- 드래그앤드롭 (v1은 클릭 기반 — 블록 클릭으로 새 Row 추가, 빈 Column 클릭으로 블록 배치)
- Undo/Redo (Zustand temporal middleware로 추후 추가 가능)
- 반응형 코드 생성 (v1은 데스크톱 고정 레이아웃, 추후 breakpoint 전략 추가)
- 별도 배포 가능한 카탈로그 패키지 추출

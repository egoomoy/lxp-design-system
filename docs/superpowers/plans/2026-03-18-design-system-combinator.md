# Design System Combinator Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a block-assembly design system that composes 20 education/video UI components and auto-generates React code.

**Architecture:** Single Vite+React app with FSD structure. Component registry pattern for centralized metadata management. Zustand store for combinator state (Row > Column > Block). Code generator reads registry metadata + store state to produce clean JSX with Tailwind classes.

**Tech Stack:** Vite, React 18, TypeScript, Tailwind CSS, shadcn/ui, Zustand, Vitest, React Testing Library

**Spec:** `docs/superpowers/specs/2026-03-18-design-system-combinator-design.md`

---

## File Structure

```
src/
├── app/
│   ├── App.tsx                          # Root component with router
│   ├── routes/index.tsx                 # Route definitions
│   ├── providers/AppProvider.tsx         # Theme, router providers
│   └── styles/globals.css               # Tailwind directives, global styles
├── pages/
│   ├── combinator/CombinatorPage.tsx     # 3-panel combinator page
│   └── catalog/CatalogPage.tsx           # Component catalog page
├── widgets/
│   ├── gnb/GNB.tsx                       # Global navigation bar
│   ├── footer/Footer.tsx                 # Footer
│   └── code-viewer/CodeViewer.tsx        # Syntax-highlighted code viewer with copy
├── features/
│   ├── block-manager/
│   │   ├── store/combinator-store.ts     # Zustand store (Row/Column/Block CRUD)
│   │   ├── store/combinator-store.test.ts
│   │   ├── ui/BlockPalette.tsx           # Left panel: block list by category
│   │   ├── ui/Canvas.tsx                 # Center panel: row/column canvas
│   │   ├── ui/RowControls.tsx            # Row action bar (move, add col, delete)
│   │   └── ui/ColumnSlot.tsx             # Single column slot (empty or with block)
│   ├── code-generator/
│   │   ├── generate-code.ts              # Code generation logic
│   │   ├── generate-code.test.ts
│   │   ├── generate-component-code.ts    # Single component code snippet
│   │   └── generate-component-code.test.ts
│   └── prop-editor/
│       ├── PropEditor.tsx                # Auto-generated prop editing form
│       └── fields/                       # Field renderers by PropType
│           ├── TextField.tsx
│           ├── NumberField.tsx
│           ├── SelectField.tsx
│           ├── BooleanField.tsx
│           ├── ImageField.tsx
│           └── ArrayField.tsx
├── entities/
│   └── component-registry/
│       ├── types.ts                      # ComponentMeta, PropDefinition, etc.
│       ├── registry.ts                   # Registry class (register, getAll, getById, etc.)
│       ├── registry.test.ts
│       └── index.ts                      # Public API
├── shared/
│   ├── ui/                               # shadcn components (installed via CLI)
│   ├── lib/
│   │   ├── utils.ts                      # cn() helper, etc.
│   │   └── clipboard.ts                  # Copy-to-clipboard utility
│   └── config/
│       └── routes.ts                     # Route path constants
└── components/                           # 20 domain components
    ├── hero-banner/
    │   ├── HeroBanner.tsx
    │   └── index.ts                      # Registry registration
    ├── category-hero/
    │   ├── CategoryHero.tsx
    │   └── index.ts
    ├── category-nav/
    │   ├── CategoryNav.tsx
    │   └── index.ts
    ├── breadcrumb/
    │   ├── Breadcrumb.tsx
    │   └── index.ts
    ├── pagination/
    │   ├── Pagination.tsx
    │   └── index.ts
    ├── course-card/
    │   ├── CourseCard.tsx
    │   └── index.ts
    ├── course-card-grid/
    │   ├── CourseCardGrid.tsx
    │   └── index.ts
    ├── course-detail/
    │   ├── CourseDetail.tsx
    │   └── index.ts
    ├── instructor-profile/
    │   ├── InstructorProfile.tsx
    │   └── index.ts
    ├── curriculum-list/
    │   ├── CurriculumList.tsx
    │   └── index.ts
    ├── pricing-card/
    │   ├── PricingCard.tsx
    │   └── index.ts
    ├── video-player/
    │   ├── VideoPlayer.tsx
    │   └── index.ts
    ├── video-playlist/
    │   ├── VideoPlaylist.tsx
    │   └── index.ts
    ├── image-gallery/
    │   ├── ImageGallery.tsx
    │   └── index.ts
    ├── review-list/
    │   ├── ReviewList.tsx
    │   └── index.ts
    ├── rating-overview/
    │   ├── RatingOverview.tsx
    │   └── index.ts
    ├── faq/
    │   ├── FAQ.tsx
    │   └── index.ts
    ├── stats-bar/
    │   ├── StatsBar.tsx
    │   └── index.ts
    ├── cta-banner/
    │   ├── CTABanner.tsx
    │   └── index.ts
    └── newsletter/
        ├── Newsletter.tsx
        └── index.ts
```

---

## Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `tailwind.config.ts`, `postcss.config.js`, `index.html`
- Create: `src/app/styles/globals.css`
- Create: `src/shared/lib/utils.ts`
- Create: `src/app/App.tsx`, `src/main.tsx`

- [ ] **Step 1: Initialize Vite project with React+TypeScript**

```bash
npm create vite@latest . -- --template react-ts
```

Accept overwrite prompts for existing files. This generates the base project.

- [ ] **Step 2: Install core dependencies**

```bash
npm install react-router-dom zustand
npm install -D tailwindcss @tailwindcss/vite vitest @testing-library/react @testing-library/jest-dom jsdom
```

- [ ] **Step 3: Configure Tailwind CSS**

Replace `src/app/styles/globals.css`:

```css
@import "tailwindcss";
```

Update `vite.config.ts`:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
  },
});
```

- [ ] **Step 4: Configure TypeScript path aliases**

Update `tsconfig.json` (or `tsconfig.app.json` if Vite scaffolded it):

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

- [ ] **Step 5: Create test setup file**

Create `src/test-setup.ts`:

```typescript
import '@testing-library/jest-dom/vitest';
```

- [ ] **Step 6: Create shared utils**

Create `src/shared/lib/utils.ts`:

```typescript
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

```bash
npm install clsx tailwind-merge
```

- [ ] **Step 7: Create minimal App with router**

Create `src/app/App.tsx`:

```tsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-950 text-white">
        <Routes>
          <Route path="/" element={<Navigate to="/combinator" replace />} />
          <Route path="/combinator" element={<div>Combinator</div>} />
          <Route path="/catalog" element={<div>Catalog</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
```

Update `src/main.tsx`:

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';
import './app/styles/globals.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

- [ ] **Step 8: Verify the app starts**

```bash
npm run dev
```

Expected: App loads at localhost:5173, shows "Combinator" text. Navigate to /catalog shows "Catalog".

- [ ] **Step 9: Install shadcn/ui**

```bash
npx shadcn@latest init
```

Select: New York style, Zinc base color, CSS variables.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: scaffold Vite + React + Tailwind + shadcn project with routing"
```

---

## Task 2: Component Registry

**Files:**
- Create: `src/entities/component-registry/types.ts`
- Create: `src/entities/component-registry/registry.ts`
- Create: `src/entities/component-registry/registry.test.ts`
- Create: `src/entities/component-registry/index.ts`

- [ ] **Step 1: Write registry types**

Create `src/entities/component-registry/types.ts`:

```typescript
import type { ComponentType } from 'react';

export type ComponentCategory = 'hero' | 'navigation' | 'content' | 'media' | 'feedback' | 'general';

export type PropType = 'text' | 'number' | 'select' | 'boolean' | 'image' | 'richtext' | 'array' | 'object';

export interface PropDefinition {
  name: string;
  label: string;
  type: PropType;
  required: boolean;
  defaultValue: unknown;
  options?: { label: string; value: string }[];
  itemSchema?: PropDefinition[];
  fields?: PropDefinition[];
}

export interface ComponentMeta {
  id: string;
  name: string;
  category: ComponentCategory;
  description: string;
  thumbnail: string;
  importPath: string;
  exportName: string;
  props: PropDefinition[];
  component: ComponentType<any>;
}
```

- [ ] **Step 2: Write failing tests for the registry**

Create `src/entities/component-registry/registry.test.ts`:

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { ComponentRegistry } from './registry';
import type { ComponentMeta } from './types';

function makeMeta(overrides: Partial<ComponentMeta> = {}): ComponentMeta {
  return {
    id: 'test-component',
    name: 'Test',
    category: 'content',
    description: 'A test component',
    thumbnail: '/test.png',
    importPath: '@/components/test',
    exportName: 'Test',
    props: [],
    component: () => null,
    ...overrides,
  };
}

describe('ComponentRegistry', () => {
  let registry: ComponentRegistry;

  beforeEach(() => {
    registry = new ComponentRegistry();
  });

  it('registers and retrieves a component by id', () => {
    registry.register(makeMeta({ id: 'card' }));
    expect(registry.getById('card')?.id).toBe('card');
  });

  it('returns undefined for unknown id', () => {
    expect(registry.getById('nope')).toBeUndefined();
  });

  it('returns all registered components', () => {
    registry.register(makeMeta({ id: 'a' }));
    registry.register(makeMeta({ id: 'b' }));
    expect(registry.getAll()).toHaveLength(2);
  });

  it('filters by category', () => {
    registry.register(makeMeta({ id: 'a', category: 'hero' }));
    registry.register(makeMeta({ id: 'b', category: 'content' }));
    registry.register(makeMeta({ id: 'c', category: 'hero' }));
    expect(registry.getByCategory('hero')).toHaveLength(2);
  });

  it('returns all categories', () => {
    registry.register(makeMeta({ id: 'a', category: 'hero' }));
    registry.register(makeMeta({ id: 'b', category: 'content' }));
    const categories = registry.getCategories();
    expect(categories).toContain('hero');
    expect(categories).toContain('content');
    expect(categories).toHaveLength(2);
  });

  it('throws on duplicate id', () => {
    registry.register(makeMeta({ id: 'dup' }));
    expect(() => registry.register(makeMeta({ id: 'dup' }))).toThrow();
  });
});
```

- [ ] **Step 3: Run tests to verify they fail**

```bash
npx vitest run src/entities/component-registry/registry.test.ts
```

Expected: FAIL — module not found.

- [ ] **Step 4: Implement the registry**

Create `src/entities/component-registry/registry.ts`:

```typescript
import type { ComponentMeta, ComponentCategory } from './types';

export class ComponentRegistry {
  private components = new Map<string, ComponentMeta>();

  register(meta: ComponentMeta): void {
    if (this.components.has(meta.id)) {
      throw new Error(`Component "${meta.id}" is already registered`);
    }
    this.components.set(meta.id, meta);
  }

  getById(id: string): ComponentMeta | undefined {
    return this.components.get(id);
  }

  getAll(): ComponentMeta[] {
    return Array.from(this.components.values());
  }

  getByCategory(category: ComponentCategory): ComponentMeta[] {
    return this.getAll().filter((c) => c.category === category);
  }

  getCategories(): ComponentCategory[] {
    const categories = new Set(this.getAll().map((c) => c.category));
    return Array.from(categories);
  }
}
```

- [ ] **Step 5: Create public API and singleton**

Create `src/entities/component-registry/index.ts`:

```typescript
export { ComponentRegistry } from './registry';
export type { ComponentMeta, ComponentCategory, PropDefinition, PropType } from './types';

import { ComponentRegistry } from './registry';
export const registry = new ComponentRegistry();
```

- [ ] **Step 6: Run tests to verify they pass**

```bash
npx vitest run src/entities/component-registry/registry.test.ts
```

Expected: All 6 tests PASS.

- [ ] **Step 7: Commit**

```bash
git add src/entities/
git commit -m "feat: implement component registry with types, tests, and singleton"
```

---

## Task 3: Combinator Zustand Store

**Files:**
- Create: `src/features/block-manager/store/combinator-store.ts`
- Create: `src/features/block-manager/store/combinator-store.test.ts`

- [ ] **Step 1: Write failing tests**

Create `src/features/block-manager/store/combinator-store.test.ts`:

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { useCombinatorStore } from './combinator-store';

describe('CombinatorStore', () => {
  beforeEach(() => {
    useCombinatorStore.setState({ rows: [], selectedBlockId: null });
  });

  it('addRow creates a row with 1 column by default', () => {
    useCombinatorStore.getState().addRow();
    const { rows } = useCombinatorStore.getState();
    expect(rows).toHaveLength(1);
    expect(rows[0].columns).toHaveLength(1);
    expect(rows[0].columnRatios).toEqual([1]);
  });

  it('addRow creates a row with N columns', () => {
    useCombinatorStore.getState().addRow(3);
    const { rows } = useCombinatorStore.getState();
    expect(rows[0].columns).toHaveLength(3);
    expect(rows[0].columnRatios).toEqual([1, 1, 1]);
  });

  it('addColumn appends a column to a row', () => {
    useCombinatorStore.getState().addRow();
    const rowId = useCombinatorStore.getState().rows[0].id;
    useCombinatorStore.getState().addColumn(rowId);
    const row = useCombinatorStore.getState().rows[0];
    expect(row.columns).toHaveLength(2);
    expect(row.columnRatios).toEqual([1, 1]);
  });

  it('removeColumn removes a column and its ratio', () => {
    useCombinatorStore.getState().addRow(3);
    const row = useCombinatorStore.getState().rows[0];
    useCombinatorStore.getState().removeColumn(row.id, row.columns[1].id);
    const updated = useCombinatorStore.getState().rows[0];
    expect(updated.columns).toHaveLength(2);
    expect(updated.columnRatios).toEqual([1, 1]);
  });

  it('removeRow removes a row', () => {
    useCombinatorStore.getState().addRow();
    useCombinatorStore.getState().addRow();
    const rowId = useCombinatorStore.getState().rows[0].id;
    useCombinatorStore.getState().removeRow(rowId);
    expect(useCombinatorStore.getState().rows).toHaveLength(1);
  });

  it('setBlock places a component in a column', () => {
    useCombinatorStore.getState().addRow();
    const colId = useCombinatorStore.getState().rows[0].columns[0].id;
    useCombinatorStore.getState().setBlock(colId, 'course-card');
    const col = useCombinatorStore.getState().rows[0].columns[0];
    expect(col.block).not.toBeNull();
    expect(col.block!.componentId).toBe('course-card');
  });

  it('clearBlock removes a block from a column', () => {
    useCombinatorStore.getState().addRow();
    const colId = useCombinatorStore.getState().rows[0].columns[0].id;
    useCombinatorStore.getState().setBlock(colId, 'course-card');
    useCombinatorStore.getState().clearBlock(colId);
    const col = useCombinatorStore.getState().rows[0].columns[0];
    expect(col.block).toBeNull();
  });

  it('updateProps updates block props', () => {
    useCombinatorStore.getState().addRow();
    const colId = useCombinatorStore.getState().rows[0].columns[0].id;
    useCombinatorStore.getState().setBlock(colId, 'course-card');
    const blockId = useCombinatorStore.getState().rows[0].columns[0].block!.id;
    useCombinatorStore.getState().updateProps(blockId, { title: 'New Title' });
    const block = useCombinatorStore.getState().rows[0].columns[0].block!;
    expect(block.props.title).toBe('New Title');
  });

  it('moveRow swaps row position', () => {
    useCombinatorStore.getState().addRow();
    useCombinatorStore.getState().addRow();
    const firstId = useCombinatorStore.getState().rows[0].id;
    useCombinatorStore.getState().moveRow(firstId, 'down');
    expect(useCombinatorStore.getState().rows[1].id).toBe(firstId);
  });

  it('setColumnRatios updates ratios', () => {
    useCombinatorStore.getState().addRow(2);
    const rowId = useCombinatorStore.getState().rows[0].id;
    useCombinatorStore.getState().setColumnRatios(rowId, [2, 1]);
    expect(useCombinatorStore.getState().rows[0].columnRatios).toEqual([2, 1]);
  });

  it('setColumnRatios rejects mismatched length', () => {
    useCombinatorStore.getState().addRow(2);
    const rowId = useCombinatorStore.getState().rows[0].id;
    useCombinatorStore.getState().setColumnRatios(rowId, [1, 1, 1]);
    // Should not update — still [1, 1]
    expect(useCombinatorStore.getState().rows[0].columnRatios).toEqual([1, 1]);
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
npx vitest run src/features/block-manager/store/combinator-store.test.ts
```

Expected: FAIL — module not found.

- [ ] **Step 3: Implement the store**

Create `src/features/block-manager/store/combinator-store.ts`:

```typescript
import { create } from 'zustand';

export interface Row {
  id: string;
  columns: Column[];
  columnRatios: number[];
}

export interface Column {
  id: string;
  block: Block | null;
}

export interface Block {
  id: string;
  componentId: string;
  props: Record<string, unknown>;
}

interface CombinatorState {
  rows: Row[];
  selectedBlockId: string | null;
  addRow: (columnCount?: number) => void;
  addColumn: (rowId: string) => void;
  removeColumn: (rowId: string, colId: string) => void;
  removeRow: (rowId: string) => void;
  setBlock: (colId: string, componentId: string) => void;
  clearBlock: (colId: string) => void;
  updateProps: (blockId: string, props: Record<string, unknown>) => void;
  moveRow: (rowId: string, direction: 'up' | 'down') => void;
  setColumnRatios: (rowId: string, ratios: number[]) => void;
  selectBlock: (blockId: string | null) => void;
}

let nextId = 0;
const uid = () => String(++nextId);

export const useCombinatorStore = create<CombinatorState>((set) => ({
  rows: [],
  selectedBlockId: null,

  addRow: (columnCount = 1) =>
    set((state) => ({
      rows: [
        ...state.rows,
        {
          id: uid(),
          columns: Array.from({ length: columnCount }, () => ({ id: uid(), block: null })),
          columnRatios: Array(columnCount).fill(1),
        },
      ],
    })),

  addColumn: (rowId) =>
    set((state) => ({
      rows: state.rows.map((row) =>
        row.id === rowId
          ? {
              ...row,
              columns: [...row.columns, { id: uid(), block: null }],
              columnRatios: [...row.columnRatios, 1],
            }
          : row,
      ),
    })),

  removeColumn: (rowId, colId) =>
    set((state) => ({
      rows: state.rows.map((row) => {
        if (row.id !== rowId) return row;
        const idx = row.columns.findIndex((c) => c.id === colId);
        if (idx === -1) return row;
        return {
          ...row,
          columns: row.columns.filter((c) => c.id !== colId),
          columnRatios: row.columnRatios.filter((_, i) => i !== idx),
        };
      }),
    })),

  removeRow: (rowId) =>
    set((state) => ({
      rows: state.rows.filter((row) => row.id !== rowId),
    })),

  setBlock: (colId, componentId) =>
    set((state) => ({
      rows: state.rows.map((row) => ({
        ...row,
        columns: row.columns.map((col) =>
          col.id === colId
            ? { ...col, block: { id: uid(), componentId, props: {} } }
            : col,
        ),
      })),
    })),

  clearBlock: (colId) =>
    set((state) => ({
      rows: state.rows.map((row) => ({
        ...row,
        columns: row.columns.map((col) =>
          col.id === colId ? { ...col, block: null } : col,
        ),
      })),
    })),

  updateProps: (blockId, newProps) =>
    set((state) => ({
      rows: state.rows.map((row) => ({
        ...row,
        columns: row.columns.map((col) =>
          col.block?.id === blockId
            ? { ...col, block: { ...col.block, props: { ...col.block.props, ...newProps } } }
            : col,
        ),
      })),
    })),

  moveRow: (rowId, direction) =>
    set((state) => {
      const idx = state.rows.findIndex((r) => r.id === rowId);
      if (idx === -1) return state;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= state.rows.length) return state;
      const rows = [...state.rows];
      [rows[idx], rows[targetIdx]] = [rows[targetIdx], rows[idx]];
      return { rows };
    }),

  setColumnRatios: (rowId, ratios) =>
    set((state) => ({
      rows: state.rows.map((row) =>
        row.id === rowId && ratios.length === row.columns.length
          ? { ...row, columnRatios: ratios }
          : row,
      ),
    })),

  selectBlock: (blockId) => set({ selectedBlockId: blockId }),
}));
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
npx vitest run src/features/block-manager/store/combinator-store.test.ts
```

Expected: All 11 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/features/block-manager/
git commit -m "feat: implement combinator Zustand store with Row/Column/Block CRUD"
```

---

## Task 4: Code Generator

**Files:**
- Create: `src/features/code-generator/generate-component-code.ts`
- Create: `src/features/code-generator/generate-component-code.test.ts`
- Create: `src/features/code-generator/generate-code.ts`
- Create: `src/features/code-generator/generate-code.test.ts`

- [ ] **Step 1: Write failing tests for single-component code generation**

Create `src/features/code-generator/generate-component-code.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { generateComponentCode } from './generate-component-code';
import type { ComponentMeta } from '@/entities/component-registry';

const mockMeta: ComponentMeta = {
  id: 'course-card',
  name: '강의 카드',
  category: 'content',
  description: '',
  thumbnail: '',
  importPath: '@/components/course-card',
  exportName: 'CourseCard',
  props: [
    { name: 'title', label: '제목', type: 'text', required: true, defaultValue: '강의 제목' },
    { name: 'price', label: '가격', type: 'number', required: false, defaultValue: 0 },
  ],
  component: () => null,
};

describe('generateComponentCode', () => {
  it('generates JSX with non-default props', () => {
    const code = generateComponentCode(mockMeta, { title: 'React 기초', price: 33000 });
    expect(code).toContain('<CourseCard');
    expect(code).toContain('title="React 기초"');
    expect(code).toContain('price={33000}');
  });

  it('omits props equal to defaultValue', () => {
    const code = generateComponentCode(mockMeta, { title: '강의 제목', price: 0 });
    expect(code).not.toContain('title=');
    expect(code).not.toContain('price=');
    expect(code).toBe('<CourseCard />');
  });

  it('generates import statement when requested', () => {
    const code = generateComponentCode(mockMeta, { title: 'Test' }, { includeImport: true });
    expect(code).toContain("import { CourseCard } from '@/components/course-card';");
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
npx vitest run src/features/code-generator/generate-component-code.test.ts
```

- [ ] **Step 3: Implement single-component code generator**

Create `src/features/code-generator/generate-component-code.ts`:

```typescript
import type { ComponentMeta } from '@/entities/component-registry';

interface Options {
  includeImport?: boolean;
  indent?: number;
}

export function generateComponentCode(
  meta: ComponentMeta,
  props: Record<string, unknown>,
  options: Options = {},
): string {
  const { includeImport = false, indent = 0 } = options;
  const lines: string[] = [];

  if (includeImport) {
    lines.push(`import { ${meta.exportName} } from '${meta.importPath}';`);
    lines.push('');
  }

  const nonDefaultProps = meta.props
    .filter((def) => {
      const value = props[def.name];
      return value !== undefined && value !== def.defaultValue;
    })
    .map((def) => {
      const value = props[def.name];
      if (typeof value === 'string') return `${def.name}="${value}"`;
      return `${def.name}={${JSON.stringify(value)}}`;
    });

  const pad = ' '.repeat(indent);

  if (nonDefaultProps.length === 0) {
    lines.push(`${pad}<${meta.exportName} />`);
  } else if (nonDefaultProps.length <= 2) {
    lines.push(`${pad}<${meta.exportName} ${nonDefaultProps.join(' ')} />`);
  } else {
    lines.push(`${pad}<${meta.exportName}`);
    for (const prop of nonDefaultProps) {
      lines.push(`${pad}  ${prop}`);
    }
    lines.push(`${pad}/>`);
  }

  return lines.join('\n');
}
```

- [ ] **Step 4: Run single-component tests**

```bash
npx vitest run src/features/code-generator/generate-component-code.test.ts
```

Expected: All 3 tests PASS.

- [ ] **Step 5: Write failing tests for full page code generation**

Create `src/features/code-generator/generate-code.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { generatePageCode } from './generate-code';
import { ComponentRegistry } from '@/entities/component-registry';
import type { ComponentMeta } from '@/entities/component-registry';
import type { Row } from '@/features/block-manager/store/combinator-store';

function makeMeta(id: string, exportName: string): ComponentMeta {
  return {
    id,
    name: id,
    category: 'content',
    description: '',
    thumbnail: '',
    importPath: `@/components/${id}`,
    exportName,
    props: [
      { name: 'title', label: 'Title', type: 'text', required: true, defaultValue: '' },
    ],
    component: () => null,
  };
}

describe('generatePageCode', () => {
  it('generates a page with single-column rows', () => {
    const reg = new ComponentRegistry();
    reg.register(makeMeta('hero-banner', 'HeroBanner'));

    const rows: Row[] = [
      {
        id: '1',
        columns: [{ id: 'c1', block: { id: 'b1', componentId: 'hero-banner', props: { title: 'Hello' } } }],
        columnRatios: [1],
      },
    ];

    const code = generatePageCode(rows, reg);
    expect(code).toContain("import { HeroBanner } from '@/components/hero-banner';");
    expect(code).toContain('<main className="flex flex-col gap-16">');
    expect(code).toContain('<section>');
    expect(code).toContain('title="Hello"');
  });

  it('generates grid for multi-column rows', () => {
    const reg = new ComponentRegistry();
    reg.register(makeMeta('card', 'Card'));

    const rows: Row[] = [
      {
        id: '1',
        columns: [
          { id: 'c1', block: { id: 'b1', componentId: 'card', props: { title: 'A' } } },
          { id: 'c2', block: { id: 'b2', componentId: 'card', props: { title: 'B' } } },
        ],
        columnRatios: [2, 1],
      },
    ];

    const code = generatePageCode(rows, reg);
    expect(code).toContain('grid-cols-[2fr_1fr]');
  });

  it('skips empty columns', () => {
    const reg = new ComponentRegistry();
    reg.register(makeMeta('card', 'Card'));

    const rows: Row[] = [
      {
        id: '1',
        columns: [
          { id: 'c1', block: { id: 'b1', componentId: 'card', props: { title: 'A' } } },
          { id: 'c2', block: null },
        ],
        columnRatios: [1, 1],
      },
    ];

    const code = generatePageCode(rows, reg);
    expect(code).toContain('Card');
    expect(code).not.toContain('undefined');
  });
});
```

- [ ] **Step 6: Implement full page code generator**

Create `src/features/code-generator/generate-code.ts`:

```typescript
import type { ComponentRegistry } from '@/entities/component-registry';
import type { Row } from '@/features/block-manager/store/combinator-store';
import { generateComponentCode } from './generate-component-code';

export function generatePageCode(rows: Row[], registry: ComponentRegistry): string {
  const imports = new Set<string>();
  const sections: string[] = [];

  for (const row of rows) {
    const filledColumns = row.columns.filter((col) => col.block);
    if (filledColumns.length === 0) continue;

    for (const col of filledColumns) {
      const meta = registry.getById(col.block!.componentId);
      if (meta) {
        imports.add(`import { ${meta.exportName} } from '${meta.importPath}';`);
      }
    }

    if (filledColumns.length === 1) {
      const block = filledColumns[0].block!;
      const meta = registry.getById(block.componentId);
      if (!meta) continue;
      const jsx = generateComponentCode(meta, block.props, { indent: 8 });
      sections.push(`      <section>\n${jsx}\n      </section>`);
    } else {
      const ratios = row.columnRatios;
      const gridClass = ratios.every((r) => r === ratios[0])
        ? `grid-cols-${ratios.length}`
        : `grid-cols-[${ratios.map((r) => `${r}fr`).join('_')}]`;

      const inner = filledColumns
        .map((col) => {
          const meta = registry.getById(col.block!.componentId);
          if (!meta) return '';
          return generateComponentCode(meta, col.block!.props, { indent: 8 });
        })
        .filter(Boolean)
        .join('\n');

      sections.push(`      <section className="grid ${gridClass} gap-6">\n${inner}\n      </section>`);
    }
  }

  const importLines = Array.from(imports).sort().join('\n');

  return `${importLines}

export default function Page() {
  return (
    <main className="flex flex-col gap-16">
${sections.join('\n')}
    </main>
  );
}
`;
}
```

- [ ] **Step 7: Run all code generator tests**

```bash
npx vitest run src/features/code-generator/
```

Expected: All 6 tests PASS.

- [ ] **Step 8: Commit**

```bash
git add src/features/code-generator/
git commit -m "feat: implement code generator for single-component and full-page output"
```

---

## Task 5: GNB and Footer Widgets

**Files:**
- Create: `src/widgets/gnb/GNB.tsx`
- Create: `src/widgets/footer/Footer.tsx`
- Modify: `src/app/App.tsx`

- [ ] **Step 1: Create GNB**

Create `src/widgets/gnb/GNB.tsx`:

```tsx
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/shared/lib/utils';

export function GNB() {
  const { pathname } = useLocation();

  return (
    <header className="flex items-center justify-between border-b border-gray-800 bg-gray-950 px-6 py-3">
      <div className="flex items-center gap-6">
        <Link to="/" className="text-lg font-bold text-white">
          DesignSystem
        </Link>
        <nav className="flex gap-4">
          <Link
            to="/combinator"
            className={cn(
              'text-sm transition-colors',
              pathname === '/combinator' ? 'text-white underline underline-offset-4' : 'text-gray-400 hover:text-white',
            )}
          >
            조합기
          </Link>
          <Link
            to="/catalog"
            className={cn(
              'text-sm transition-colors',
              pathname === '/catalog' ? 'text-white underline underline-offset-4' : 'text-gray-400 hover:text-white',
            )}
          >
            카탈로그
          </Link>
        </nav>
      </div>
      <div className="text-sm text-gray-400">프로필</div>
    </header>
  );
}
```

- [ ] **Step 2: Create Footer**

Create `src/widgets/footer/Footer.tsx`:

```tsx
export function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-950 px-6 py-6">
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span className="font-semibold text-gray-400">DesignSystem</span>
        <span>contact@designsystem.dev</span>
      </div>
    </footer>
  );
}
```

- [ ] **Step 3: Integrate GNB and Footer into App**

Update `src/app/App.tsx`:

```tsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GNB } from '@/widgets/gnb/GNB';
import { Footer } from '@/widgets/footer/Footer';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-gray-950 text-white">
        <GNB />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Navigate to="/combinator" replace />} />
            <Route path="/combinator" element={<div className="p-6">Combinator</div>} />
            <Route path="/catalog" element={<div className="p-6">Catalog</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
```

- [ ] **Step 4: Verify visually**

```bash
npm run dev
```

Expected: GNB with logo, nav links (조합기/카탈로그), profile. Footer with logo and contact. Active link highlighted.

- [ ] **Step 5: Commit**

```bash
git add src/widgets/ src/app/App.tsx
git commit -m "feat: add GNB and Footer widgets with routing integration"
```

---

## Task 6: Prop Editor Feature

**Files:**
- Create: `src/features/prop-editor/PropEditor.tsx`
- Create: `src/features/prop-editor/fields/TextField.tsx`
- Create: `src/features/prop-editor/fields/NumberField.tsx`
- Create: `src/features/prop-editor/fields/SelectField.tsx`
- Create: `src/features/prop-editor/fields/BooleanField.tsx`
- Create: `src/features/prop-editor/fields/ImageField.tsx`
- Create: `src/features/prop-editor/fields/ArrayField.tsx`

- [ ] **Step 1: Create field components**

Create `src/features/prop-editor/fields/TextField.tsx`:

```tsx
import type { PropDefinition } from '@/entities/component-registry';

interface Props {
  definition: PropDefinition;
  value: unknown;
  onChange: (value: string) => void;
}

export function TextField({ definition, value, onChange }: Props) {
  return (
    <div className="mb-3">
      <label className="mb-1 block text-xs text-gray-400">
        {definition.label}
        {definition.required && <span className="ml-1 text-red-400">*</span>}
      </label>
      <input
        type="text"
        className="w-full rounded border border-gray-700 bg-gray-900 px-3 py-1.5 text-sm text-white"
        value={String(value ?? '')}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
```

Create `src/features/prop-editor/fields/NumberField.tsx`:

```tsx
import type { PropDefinition } from '@/entities/component-registry';

interface Props {
  definition: PropDefinition;
  value: unknown;
  onChange: (value: number) => void;
}

export function NumberField({ definition, value, onChange }: Props) {
  return (
    <div className="mb-3">
      <label className="mb-1 block text-xs text-gray-400">
        {definition.label}
        {definition.required && <span className="ml-1 text-red-400">*</span>}
      </label>
      <input
        type="number"
        className="w-full rounded border border-gray-700 bg-gray-900 px-3 py-1.5 text-sm text-white"
        value={Number(value ?? 0)}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}
```

Create `src/features/prop-editor/fields/SelectField.tsx`:

```tsx
import type { PropDefinition } from '@/entities/component-registry';

interface Props {
  definition: PropDefinition;
  value: unknown;
  onChange: (value: string) => void;
}

export function SelectField({ definition, value, onChange }: Props) {
  return (
    <div className="mb-3">
      <label className="mb-1 block text-xs text-gray-400">
        {definition.label}
        {definition.required && <span className="ml-1 text-red-400">*</span>}
      </label>
      <select
        className="w-full rounded border border-gray-700 bg-gray-900 px-3 py-1.5 text-sm text-white"
        value={String(value ?? '')}
        onChange={(e) => onChange(e.target.value)}
      >
        {definition.options?.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
```

Create `src/features/prop-editor/fields/BooleanField.tsx`:

```tsx
import type { PropDefinition } from '@/entities/component-registry';

interface Props {
  definition: PropDefinition;
  value: unknown;
  onChange: (value: boolean) => void;
}

export function BooleanField({ definition, value, onChange }: Props) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <input
        type="checkbox"
        className="rounded border-gray-700"
        checked={Boolean(value)}
        onChange={(e) => onChange(e.target.checked)}
      />
      <label className="text-xs text-gray-400">
        {definition.label}
      </label>
    </div>
  );
}
```

Create `src/features/prop-editor/fields/ImageField.tsx`:

```tsx
import type { PropDefinition } from '@/entities/component-registry';

interface Props {
  definition: PropDefinition;
  value: unknown;
  onChange: (value: string) => void;
}

export function ImageField({ definition, value, onChange }: Props) {
  return (
    <div className="mb-3">
      <label className="mb-1 block text-xs text-gray-400">
        {definition.label}
        {definition.required && <span className="ml-1 text-red-400">*</span>}
      </label>
      <input
        type="text"
        placeholder="이미지 URL"
        className="w-full rounded border border-gray-700 bg-gray-900 px-3 py-1.5 text-sm text-white"
        value={String(value ?? '')}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <img
          src={String(value)}
          alt="preview"
          className="mt-2 h-20 w-full rounded border border-gray-700 object-cover"
        />
      )}
    </div>
  );
}
```

Create `src/features/prop-editor/fields/ArrayField.tsx`:

```tsx
import type { PropDefinition } from '@/entities/component-registry';

interface Props {
  definition: PropDefinition;
  value: unknown;
  onChange: (value: unknown[]) => void;
}

export function ArrayField({ definition, value, onChange }: Props) {
  const items = Array.isArray(value) ? value : [];

  return (
    <div className="mb-3">
      <label className="mb-1 block text-xs text-gray-400">
        {definition.label} ({items.length}개)
      </label>
      <textarea
        className="w-full rounded border border-gray-700 bg-gray-900 px-3 py-1.5 text-xs text-white font-mono"
        rows={4}
        value={JSON.stringify(items, null, 2)}
        onChange={(e) => {
          try {
            onChange(JSON.parse(e.target.value));
          } catch {
            // invalid JSON, ignore
          }
        }}
      />
    </div>
  );
}
```

- [ ] **Step 2: Create PropEditor component**

Create `src/features/prop-editor/PropEditor.tsx`:

```tsx
import type { PropDefinition } from '@/entities/component-registry';
import { TextField } from './fields/TextField';
import { NumberField } from './fields/NumberField';
import { SelectField } from './fields/SelectField';
import { BooleanField } from './fields/BooleanField';
import { ImageField } from './fields/ImageField';
import { ArrayField } from './fields/ArrayField';

interface Props {
  definitions: PropDefinition[];
  values: Record<string, unknown>;
  onChange: (name: string, value: unknown) => void;
}

const FIELD_MAP: Record<string, React.ComponentType<any>> = {
  text: TextField,
  number: NumberField,
  select: SelectField,
  boolean: BooleanField,
  image: ImageField,
  richtext: TextField,
  array: ArrayField,
  object: ArrayField,
};

export function PropEditor({ definitions, values, onChange }: Props) {
  return (
    <div>
      {definitions.map((def) => {
        const Field = FIELD_MAP[def.type] ?? TextField;
        return (
          <Field
            key={def.name}
            definition={def}
            value={values[def.name] ?? def.defaultValue}
            onChange={(value: unknown) => onChange(def.name, value)}
          />
        );
      })}
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/features/prop-editor/
git commit -m "feat: implement PropEditor with field renderers for all prop types"
```

---

## Task 7: Code Viewer Widget

**Files:**
- Create: `src/widgets/code-viewer/CodeViewer.tsx`
- Create: `src/shared/lib/clipboard.ts`

- [ ] **Step 1: Create clipboard utility**

Create `src/shared/lib/clipboard.ts`:

```typescript
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
```

- [ ] **Step 2: Create CodeViewer**

Create `src/widgets/code-viewer/CodeViewer.tsx`:

```tsx
import { useState } from 'react';
import { copyToClipboard } from '@/shared/lib/clipboard';

interface Props {
  code: string;
  language?: string;
}

export function CodeViewer({ code }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(code);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative rounded-lg border border-gray-700 bg-gray-900">
      <div className="flex items-center justify-between border-b border-gray-700 px-4 py-2">
        <span className="text-xs text-gray-400">Generated Code</span>
        <button
          onClick={handleCopy}
          className="rounded bg-blue-600 px-3 py-1 text-xs text-white transition-colors hover:bg-blue-500"
        >
          {copied ? '복사됨!' : '코드 복사'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed text-cyan-300">
        <code>{code}</code>
      </pre>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/widgets/code-viewer/ src/shared/lib/clipboard.ts
git commit -m "feat: add CodeViewer widget with copy-to-clipboard"
```

---

## Task 8: Domain Components (20개)

**Files:**
- Create: `src/components/<name>/ComponentName.tsx` (20 files)
- Create: `src/components/<name>/index.ts` (20 files)
- Create: `src/components/register-all.ts`

This task creates all 20 domain components with dummy content and registers them in the registry. Each component is a presentational React component with typed props.

- [ ] **Step 1: Create all 20 components and their registry registrations**

Create each component following this pattern. Each component gets its own directory with `ComponentName.tsx` (the UI) and `index.ts` (the registry registration).

**Components to create (listed by category):**

Hero:
1. `src/components/hero-banner/HeroBanner.tsx` + `index.ts`
2. `src/components/category-hero/CategoryHero.tsx` + `index.ts`

Navigation:
3. `src/components/category-nav/CategoryNav.tsx` + `index.ts`
4. `src/components/breadcrumb/Breadcrumb.tsx` + `index.ts`
5. `src/components/pagination/Pagination.tsx` + `index.ts`

Content:
6. `src/components/course-card/CourseCard.tsx` + `index.ts`
7. `src/components/course-card-grid/CourseCardGrid.tsx` + `index.ts`
8. `src/components/course-detail/CourseDetail.tsx` + `index.ts`
9. `src/components/instructor-profile/InstructorProfile.tsx` + `index.ts`
10. `src/components/curriculum-list/CurriculumList.tsx` + `index.ts`
11. `src/components/pricing-card/PricingCard.tsx` + `index.ts`

Media:
12. `src/components/video-player/VideoPlayer.tsx` + `index.ts`
13. `src/components/video-playlist/VideoPlaylist.tsx` + `index.ts`
14. `src/components/image-gallery/ImageGallery.tsx` + `index.ts`

Feedback:
15. `src/components/review-list/ReviewList.tsx` + `index.ts`
16. `src/components/rating-overview/RatingOverview.tsx` + `index.ts`
17. `src/components/faq/FAQ.tsx` + `index.ts`

General:
18. `src/components/stats-bar/StatsBar.tsx` + `index.ts`
19. `src/components/cta-banner/CTABanner.tsx` + `index.ts`
20. `src/components/newsletter/Newsletter.tsx` + `index.ts`

Example pattern for each — CourseCard:

`src/components/course-card/CourseCard.tsx`:
```tsx
interface CourseCardProps {
  title: string;
  instructor: string;
  price: number;
  thumbnail: string;
  rating: number;
}

export function CourseCard({
  title = '강의 제목',
  instructor = '강사',
  price = 0,
  thumbnail = '/placeholder.png',
  rating = 0,
}: Partial<CourseCardProps>) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-700 bg-gray-900">
      <div className="flex h-40 items-center justify-center bg-gray-800 text-gray-500">
        {thumbnail === '/placeholder.png' ? '썸네일' : <img src={thumbnail} alt={title} className="h-full w-full object-cover" />}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-white">{title}</h3>
        <p className="mt-1 text-sm text-gray-400">{instructor}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-bold text-blue-400">₩{price.toLocaleString()}</span>
          {rating > 0 && <span className="text-sm text-yellow-400">⭐ {rating}</span>}
        </div>
      </div>
    </div>
  );
}
```

`src/components/course-card/index.ts`:
```typescript
import { registry } from '@/entities/component-registry';
import { CourseCard } from './CourseCard';

registry.register({
  id: 'course-card',
  name: '강의 카드',
  category: 'content',
  description: '강의 썸네일, 제목, 강사, 가격을 표시하는 카드',
  thumbnail: '/thumbnails/course-card.png',
  importPath: '@/components/course-card',
  exportName: 'CourseCard',
  props: [
    { name: 'title', label: '강의 제목', type: 'text', required: true, defaultValue: '강의 제목' },
    { name: 'instructor', label: '강사명', type: 'text', required: true, defaultValue: '강사' },
    { name: 'price', label: '가격', type: 'number', required: false, defaultValue: 0 },
    { name: 'thumbnail', label: '썸네일', type: 'image', required: false, defaultValue: '/placeholder.png' },
    { name: 'rating', label: '평점', type: 'number', required: false, defaultValue: 0 },
  ],
  component: CourseCard,
});
```

Follow this exact pattern for all 20 components, with appropriate props for each domain.

- [ ] **Step 2: Create register-all entry point**

Create `src/components/register-all.ts`:

```typescript
// Import all component registrations
import './hero-banner';
import './category-hero';
import './category-nav';
import './breadcrumb';
import './pagination';
import './course-card';
import './course-card-grid';
import './course-detail';
import './instructor-profile';
import './curriculum-list';
import './pricing-card';
import './video-player';
import './video-playlist';
import './image-gallery';
import './review-list';
import './rating-overview';
import './faq';
import './stats-bar';
import './cta-banner';
import './newsletter';
```

- [ ] **Step 3: Import register-all in main.tsx**

Add to top of `src/main.tsx`:

```typescript
import './components/register-all';
```

- [ ] **Step 4: Verify registry has 20 components**

Open browser console and run, or add a temporary log:

```typescript
import { registry } from '@/entities/component-registry';
console.log('Registered:', registry.getAll().length); // should be 20
```

- [ ] **Step 5: Commit**

```bash
git add src/components/ src/main.tsx
git commit -m "feat: implement 20 domain components with registry registrations"
```

---

## Task 9: Combinator Page

**Files:**
- Create: `src/features/block-manager/ui/BlockPalette.tsx`
- Create: `src/features/block-manager/ui/Canvas.tsx`
- Create: `src/features/block-manager/ui/RowControls.tsx`
- Create: `src/features/block-manager/ui/ColumnSlot.tsx`
- Create: `src/pages/combinator/CombinatorPage.tsx`
- Modify: `src/app/App.tsx`

- [ ] **Step 1: Create BlockPalette (left panel)**

Create `src/features/block-manager/ui/BlockPalette.tsx`:

```tsx
import { registry } from '@/entities/component-registry';
import { useCombinatorStore } from '../store/combinator-store';

export function BlockPalette() {
  const addRow = useCombinatorStore((s) => s.addRow);
  const categories = registry.getCategories();

  const handleAddBlock = (componentId: string) => {
    addRow(1);
    const rows = useCombinatorStore.getState().rows;
    const lastRow = rows[rows.length - 1];
    useCombinatorStore.getState().setBlock(lastRow.columns[0].id, componentId);
  };

  return (
    <div className="w-56 shrink-0 overflow-y-auto border-r border-gray-800 bg-gray-950 p-3">
      <h2 className="mb-3 text-xs font-bold uppercase text-gray-500">블록 목록</h2>
      {categories.map((category) => (
        <div key={category} className="mb-4">
          <h3 className="mb-1 text-xs font-semibold capitalize text-gray-600">{category}</h3>
          {registry.getByCategory(category).map((meta) => (
            <button
              key={meta.id}
              onClick={() => handleAddBlock(meta.id)}
              className="mb-1 w-full rounded-md border border-gray-700 bg-gray-900 px-3 py-2 text-left text-sm text-gray-300 transition-colors hover:border-blue-500 hover:text-white"
            >
              {meta.name}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Create RowControls**

Create `src/features/block-manager/ui/RowControls.tsx`:

```tsx
import { useCombinatorStore } from '../store/combinator-store';

interface Props {
  rowId: string;
}

export function RowControls({ rowId }: Props) {
  const { moveRow, removeRow, addColumn } = useCombinatorStore();

  return (
    <div className="flex items-center gap-1 bg-gray-800 px-3 py-1 text-xs text-gray-300">
      <button onClick={() => addColumn(rowId)} className="hover:text-white">+ 열</button>
      <span className="mx-1 text-gray-600">|</span>
      <button onClick={() => moveRow(rowId, 'up')} className="hover:text-white">↑</button>
      <button onClick={() => moveRow(rowId, 'down')} className="hover:text-white">↓</button>
      <button onClick={() => removeRow(rowId)} className="ml-auto text-red-400 hover:text-red-300">✕</button>
    </div>
  );
}
```

- [ ] **Step 3: Create ColumnSlot**

Create `src/features/block-manager/ui/ColumnSlot.tsx`:

```tsx
import { registry } from '@/entities/component-registry';
import { useCombinatorStore } from '../store/combinator-store';
import type { Column } from '../store/combinator-store';

interface Props {
  column: Column;
}

export function ColumnSlot({ column }: Props) {
  const { selectBlock, clearBlock } = useCombinatorStore();
  const selectedBlockId = useCombinatorStore((s) => s.selectedBlockId);

  if (!column.block) {
    return (
      <div className="flex min-h-[80px] items-center justify-center border border-dashed border-gray-700 text-sm text-gray-500">
        빈 열
      </div>
    );
  }

  const meta = registry.getById(column.block.componentId);
  if (!meta) return null;

  const Component = meta.component;
  const isSelected = selectedBlockId === column.block.id;

  return (
    <div
      className={`relative cursor-pointer border-2 ${isSelected ? 'border-blue-500' : 'border-transparent'} rounded`}
      onClick={() => selectBlock(column.block!.id)}
    >
      <button
        onClick={(e) => { e.stopPropagation(); clearBlock(column.id); }}
        className="absolute right-1 top-1 z-10 rounded bg-gray-800 px-1.5 py-0.5 text-xs text-red-400 hover:text-red-300"
      >
        ✕
      </button>
      <Component {...column.block.props} />
    </div>
  );
}
```

- [ ] **Step 4: Create Canvas (center panel)**

Create `src/features/block-manager/ui/Canvas.tsx`:

```tsx
import { useCombinatorStore } from '../store/combinator-store';
import { RowControls } from './RowControls';
import { ColumnSlot } from './ColumnSlot';

export function Canvas() {
  const rows = useCombinatorStore((s) => s.rows);
  const addRow = useCombinatorStore((s) => s.addRow);

  return (
    <div className="flex-1 overflow-y-auto bg-gray-950 p-4">
      <h2 className="mb-3 text-xs font-bold uppercase text-gray-500">캔버스</h2>
      {rows.map((row) => (
        <div key={row.id} className="mb-3 overflow-hidden rounded-lg border border-gray-700">
          <RowControls rowId={row.id} />
          <div
            className="grid gap-px bg-gray-700"
            style={{
              gridTemplateColumns: row.columnRatios.map((r) => `${r}fr`).join(' '),
            }}
          >
            {row.columns.map((col) => (
              <div key={col.id} className="bg-gray-900 p-2">
                <ColumnSlot column={col} />
              </div>
            ))}
          </div>
        </div>
      ))}
      <button
        onClick={() => addRow()}
        className="w-full rounded-lg border-2 border-dashed border-gray-700 py-4 text-sm text-gray-500 transition-colors hover:border-gray-500 hover:text-gray-300"
      >
        + Row 추가
      </button>
    </div>
  );
}
```

- [ ] **Step 5: Create CombinatorPage**

Create `src/pages/combinator/CombinatorPage.tsx`:

```tsx
import { BlockPalette } from '@/features/block-manager/ui/BlockPalette';
import { Canvas } from '@/features/block-manager/ui/Canvas';
import { PropEditor } from '@/features/prop-editor/PropEditor';
import { CodeViewer } from '@/widgets/code-viewer/CodeViewer';
import { registry } from '@/entities/component-registry';
import { useCombinatorStore } from '@/features/block-manager/store/combinator-store';
import { generatePageCode } from '@/features/code-generator/generate-code';
import { ComponentRegistry } from '@/entities/component-registry';

export function CombinatorPage() {
  const rows = useCombinatorStore((s) => s.rows);
  const selectedBlockId = useCombinatorStore((s) => s.selectedBlockId);
  const updateProps = useCombinatorStore((s) => s.updateProps);

  // Find selected block
  let selectedBlock: { componentId: string; props: Record<string, unknown>; id: string } | null = null;
  for (const row of rows) {
    for (const col of row.columns) {
      if (col.block?.id === selectedBlockId) {
        selectedBlock = col.block;
      }
    }
  }

  const selectedMeta = selectedBlock ? registry.getById(selectedBlock.componentId) : null;
  const code = generatePageCode(rows, registry as unknown as ComponentRegistry);

  return (
    <div className="flex h-[calc(100vh-theme(spacing.12)-theme(spacing.16))]">
      <BlockPalette />
      <Canvas />
      <div className="w-64 shrink-0 overflow-y-auto border-l border-gray-800 bg-gray-950 p-3">
        {selectedMeta && selectedBlock ? (
          <>
            <h2 className="mb-1 text-sm font-bold text-white">{selectedMeta.name}</h2>
            <p className="mb-3 text-xs text-gray-500">{selectedMeta.description}</p>
            <PropEditor
              definitions={selectedMeta.props}
              values={selectedBlock.props}
              onChange={(name, value) => updateProps(selectedBlock!.id, { [name]: value })}
            />
          </>
        ) : (
          <p className="text-sm text-gray-500">블록을 선택하면 속성을 편집할 수 있습니다</p>
        )}
        <div className="mt-4 border-t border-gray-700 pt-4">
          <CodeViewer code={code} />
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 6: Wire up route**

Update `src/app/App.tsx` to import and use `CombinatorPage`:

```tsx
import { CombinatorPage } from '@/pages/combinator/CombinatorPage';
// ... in Routes:
<Route path="/combinator" element={<CombinatorPage />} />
```

- [ ] **Step 7: Verify end-to-end**

```bash
npm run dev
```

Expected: 3-panel combinator. Click blocks from palette → added to canvas. Click block → props editor appears. Edit props → preview updates. Code viewer shows generated JSX.

- [ ] **Step 8: Commit**

```bash
git add src/features/block-manager/ui/ src/pages/combinator/ src/app/App.tsx
git commit -m "feat: implement combinator page with 3-panel layout"
```

---

## Task 10: Catalog Page

**Files:**
- Create: `src/pages/catalog/CatalogPage.tsx`
- Modify: `src/app/App.tsx`

- [ ] **Step 1: Create CatalogPage**

Create `src/pages/catalog/CatalogPage.tsx`:

```tsx
import { useState } from 'react';
import { registry } from '@/entities/component-registry';
import type { ComponentMeta } from '@/entities/component-registry';
import { PropEditor } from '@/features/prop-editor/PropEditor';
import { generateComponentCode } from '@/features/code-generator/generate-component-code';
import { CodeViewer } from '@/widgets/code-viewer/CodeViewer';

export function CatalogPage() {
  const allComponents = registry.getAll();
  const categories = registry.getCategories();
  const [selectedId, setSelectedId] = useState<string>(allComponents[0]?.id ?? '');
  const [search, setSearch] = useState('');
  const [propsValues, setPropsValues] = useState<Record<string, Record<string, unknown>>>({});

  const selected = registry.getById(selectedId);

  const getProps = (meta: ComponentMeta) => {
    if (propsValues[meta.id]) return propsValues[meta.id];
    const defaults: Record<string, unknown> = {};
    for (const def of meta.props) {
      defaults[def.name] = def.defaultValue;
    }
    return defaults;
  };

  const handlePropChange = (name: string, value: unknown) => {
    if (!selected) return;
    setPropsValues((prev) => ({
      ...prev,
      [selected.id]: { ...getProps(selected), [name]: value },
    }));
  };

  const handleReset = () => {
    if (!selected) return;
    setPropsValues((prev) => {
      const next = { ...prev };
      delete next[selected.id];
      return next;
    });
  };

  const filteredComponents = search
    ? allComponents.filter((c) => c.name.includes(search) || c.id.includes(search.toLowerCase()))
    : allComponents;

  return (
    <div className="flex h-[calc(100vh-theme(spacing.12)-theme(spacing.16))]">
      {/* Left: Component Tree */}
      <div className="w-52 shrink-0 overflow-y-auto border-r border-gray-800 bg-gray-950 p-3">
        <input
          type="text"
          placeholder="🔍 검색..."
          className="mb-3 w-full rounded border border-gray-700 bg-gray-900 px-3 py-1.5 text-sm text-white"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {categories.map((cat) => {
          const components = filteredComponents.filter((c) => c.category === cat);
          if (components.length === 0) return null;
          return (
            <div key={cat} className="mb-3">
              <h3 className="mb-1 text-xs font-semibold capitalize text-gray-600">{cat}</h3>
              {components.map((meta) => (
                <button
                  key={meta.id}
                  onClick={() => setSelectedId(meta.id)}
                  className={`mb-0.5 w-full rounded px-2 py-1 text-left text-sm ${
                    selectedId === meta.id ? 'bg-blue-600/20 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {meta.name}
                </button>
              ))}
            </div>
          );
        })}
      </div>

      {/* Center: Preview + Code */}
      {selected && (
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Info */}
          <div className="border-b border-gray-800 bg-gray-950 px-6 py-4">
            <h1 className="text-xl font-bold text-white">{selected.exportName}</h1>
            <p className="mt-1 text-sm text-gray-400">{selected.description}</p>
            <span className="mt-2 inline-block rounded-full bg-blue-600/20 px-3 py-0.5 text-xs capitalize text-blue-400">
              {selected.category}
            </span>
          </div>

          {/* Preview */}
          <div className="flex flex-1 items-center justify-center overflow-auto bg-gray-900 p-8">
            <selected.component {...getProps(selected)} />
          </div>

          {/* Code */}
          <div className="border-t border-gray-800">
            <CodeViewer
              code={generateComponentCode(selected, getProps(selected), { includeImport: true })}
            />
          </div>
        </div>
      )}

      {/* Right: Props Playground */}
      {selected && (
        <div className="w-60 shrink-0 overflow-y-auto border-l border-gray-800 bg-gray-950 p-3">
          <h2 className="mb-3 text-xs font-bold uppercase text-gray-500">Props Playground</h2>
          <PropEditor
            definitions={selected.props}
            values={getProps(selected)}
            onChange={handlePropChange}
          />
          <button
            onClick={handleReset}
            className="mt-3 w-full rounded bg-gray-800 py-1.5 text-xs text-gray-400 hover:text-white"
          >
            기본값으로 초기화
          </button>
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Wire up route**

Update `src/app/App.tsx`:

```tsx
import { CatalogPage } from '@/pages/catalog/CatalogPage';
// ... in Routes:
<Route path="/catalog" element={<CatalogPage />} />
```

- [ ] **Step 3: Verify**

```bash
npm run dev
```

Navigate to /catalog. Expected: Component tree on left, preview center, props playground right. Changing props updates preview and code.

- [ ] **Step 4: Commit**

```bash
git add src/pages/catalog/ src/app/App.tsx
git commit -m "feat: implement catalog page with component tree, preview, and props playground"
```

---

## Task 11: Final Integration and Verification

- [ ] **Step 1: Run all tests**

```bash
npx vitest run
```

Expected: All tests pass.

- [ ] **Step 2: Run type check**

```bash
npx tsc --noEmit
```

Expected: No type errors.

- [ ] **Step 3: Full end-to-end smoke test**

```bash
npm run dev
```

Verify:
1. GNB links work (조합기 ↔ 카탈로그)
2. Combinator: add blocks, edit props, reorder rows, add/remove columns, copy code
3. Catalog: browse all 20 components, search, edit props, copy code
4. Footer displays correctly

- [ ] **Step 4: Build check**

```bash
npm run build
```

Expected: Build succeeds without errors.

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "chore: final integration — all tests pass, build clean"
```

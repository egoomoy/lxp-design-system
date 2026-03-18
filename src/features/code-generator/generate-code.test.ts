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

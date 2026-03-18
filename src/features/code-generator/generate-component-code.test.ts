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

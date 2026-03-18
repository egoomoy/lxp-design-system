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

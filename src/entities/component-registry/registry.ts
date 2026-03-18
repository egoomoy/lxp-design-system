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

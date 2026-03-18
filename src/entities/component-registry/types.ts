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

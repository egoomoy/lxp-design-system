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

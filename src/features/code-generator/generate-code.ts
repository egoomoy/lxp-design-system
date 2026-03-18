import type { ComponentRegistry } from '@/entities/component-registry';
import type { Row, Column } from '@/features/block-manager/store/combinator-store';
import { generateComponentCode } from './generate-component-code';

function generateColumnBlocks(col: Column, registry: ComponentRegistry, indent: number): string {
  return col.blocks
    .map((block) => {
      const meta = registry.getById(block.componentId);
      if (!meta) return '';
      return generateComponentCode(meta, block.props, { indent });
    })
    .filter(Boolean)
    .join('\n');
}

export function generatePageCode(rows: Row[], registry: ComponentRegistry): string {
  const imports = new Set<string>();
  const sections: string[] = [];

  for (const row of rows) {
    const filledColumns = row.columns.filter((col) => col.blocks.length > 0);
    if (filledColumns.length === 0) continue;

    // Collect imports
    for (const col of filledColumns) {
      for (const block of col.blocks) {
        const meta = registry.getById(block.componentId);
        if (meta) {
          imports.add(`import { ${meta.exportName} } from '${meta.importPath}';`);
        }
      }
    }

    const bgClass = row.bgColor === 'gray' ? ' className="bg-gray-50"' : '';

    if (filledColumns.length === 1 && row.columnRatios.length === 1) {
      const jsx = generateColumnBlocks(filledColumns[0], registry, 8);
      sections.push(`      <section${bgClass}>\n${jsx}\n      </section>`);
    } else {
      const ratios = row.columnRatios;
      const gridClass = ratios.every((r) => r === ratios[0])
        ? `grid-cols-${ratios.length}`
        : `grid-cols-[${ratios.map((r) => `${r}fr`).join('_')}]`;

      const inner = row.columns
        .map((col) => {
          if (col.blocks.length === 0) return '          <div />';
          const stickyClass = col.sticky ? ' className="sticky top-0"' : '';
          const blocksJsx = generateColumnBlocks(col, registry, 12);
          return `          <div${stickyClass}>\n${blocksJsx}\n          </div>`;
        })
        .join('\n');

      sections.push(`      <section${bgClass ? ` ${bgClass.trim()}` : ''} className="grid ${gridClass} gap-6">\n${inner}\n      </section>`);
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

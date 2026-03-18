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

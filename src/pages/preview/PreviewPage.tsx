import { registry } from '@/entities/component-registry';
import { useCombinatorStore } from '@/features/block-manager/store/combinator-store';
import { LxpGnb } from '@/components/lxp-gnb/LxpGnb';
import { LxpFooter } from '@/components/lxp-footer/LxpFooter';

export function PreviewPage() {
  const rows = useCombinatorStore((s) => s.rows);

  const hasBlocks = rows.some((row) => row.columns.some((col) => col.blocks.length > 0));

  if (!hasBlocks) {
    return (
      <div className="flex min-h-screen flex-col">
        <LxpGnb />
        <div className="flex flex-1 items-center justify-center text-gray-400">
          조합기에서 컴포넌트를 추가한 후 미리보기를 확인하세요.
        </div>
        <LxpFooter />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <LxpGnb />
      <main className="flex-1">
        <div className="flex flex-col">
          {rows.map((row) => {
            const filledColumns = row.columns.filter((col) => col.blocks.length > 0);
            if (filledColumns.length === 0) return null;

            const bgClass = row.bgColor === 'gray' ? 'bg-gray-50' : 'bg-white';

            return (
              <section key={row.id} className={bgClass}>
                <div className="mx-auto max-w-[1320px] px-4">
                  {row.columns.length === 1 && row.columnRatios.length === 1 ? (
                    <div className="py-6">
                      {row.columns[0].blocks.map((block) => {
                        const meta = registry.getById(block.componentId);
                        if (!meta) return null;
                        const Component = meta.component;
                        return <div key={block.id} className="mb-4 last:mb-0"><Component {...block.props} /></div>;
                      })}
                    </div>
                  ) : (
                    <div
                      className="grid gap-6 py-6"
                      style={{ gridTemplateColumns: row.columnRatios.map((r) => `${r}fr`).join(' ') }}
                    >
                      {row.columns.map((col) => (
                        <div key={col.id} className={col.sticky ? 'sticky top-0 self-start' : ''}>
                          {col.blocks.map((block) => {
                            const meta = registry.getById(block.componentId);
                            if (!meta) return null;
                            const Component = meta.component;
                            return <div key={block.id} className="mb-4 last:mb-0"><Component {...block.props} /></div>;
                          })}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </main>
      <LxpFooter />
    </div>
  );
}

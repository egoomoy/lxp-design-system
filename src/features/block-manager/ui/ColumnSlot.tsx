import { registry } from '@/entities/component-registry';
import { useCombinatorStore } from '../store/combinator-store';
import type { Column } from '../store/combinator-store';

interface Props {
  column: Column;
}

export function ColumnSlot({ column }: Props) {
  const selectBlock = useCombinatorStore((s) => s.selectBlock);
  const removeBlock = useCombinatorStore((s) => s.removeBlock);
  const moveBlock = useCombinatorStore((s) => s.moveBlock);
  const selectedBlockId = useCombinatorStore((s) => s.selectedBlockId);
  const targetColumnId = useCombinatorStore((s) => s.targetColumnId);
  const selectTargetColumn = useCombinatorStore((s) => s.selectTargetColumn);

  const isTarget = targetColumnId === column.id;

  return (
    <div className={`space-y-2 ${column.sticky ? 'sticky top-0' : ''}`}>
      {column.blocks.map((block) => {
        const meta = registry.getById(block.componentId);
        if (!meta) return null;
        const Component = meta.component;
        const isSelected = selectedBlockId === block.id;

        return (
          <div
            key={block.id}
            className={`relative cursor-pointer rounded border-2 ${isSelected ? 'border-blue-500' : 'border-transparent hover:border-gray-200'}`}
            onClick={() => selectBlock(block.id)}
          >
            <div className="absolute right-1 top-1 z-10 flex gap-1">
              {column.blocks.length > 1 && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); moveBlock(column.id, block.id, 'up'); }}
                    className="rounded bg-white/80 px-1 py-0.5 text-[10px] text-gray-400 shadow-sm hover:text-gray-600"
                  >↑</button>
                  <button
                    onClick={(e) => { e.stopPropagation(); moveBlock(column.id, block.id, 'down'); }}
                    className="rounded bg-white/80 px-1 py-0.5 text-[10px] text-gray-400 shadow-sm hover:text-gray-600"
                  >↓</button>
                </>
              )}
              <button
                onClick={(e) => { e.stopPropagation(); removeBlock(column.id, block.id); }}
                className="rounded bg-white/80 px-1 py-0.5 text-[10px] text-red-400 shadow-sm hover:text-red-600"
              >✕</button>
            </div>
            <Component {...block.props} />
          </div>
        );
      })}

      <button
        onClick={() => selectTargetColumn(isTarget ? null : column.id)}
        className={`flex min-h-[48px] w-full items-center justify-center rounded border border-dashed text-xs transition-colors ${
          isTarget
            ? 'border-blue-500 bg-blue-50 text-blue-500'
            : 'border-gray-200 text-gray-400 hover:border-blue-400 hover:text-blue-400'
        }`}
      >
        {isTarget ? '← 왼쪽 목록에서 선택' : '+ 블록 추가'}
      </button>
    </div>
  );
}

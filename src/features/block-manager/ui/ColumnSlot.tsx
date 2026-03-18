import { registry } from '@/entities/component-registry';
import { useCombinatorStore } from '../store/combinator-store';
import type { Column } from '../store/combinator-store';

interface Props {
  column: Column;
}

export function ColumnSlot({ column }: Props) {
  const selectBlock = useCombinatorStore((s) => s.selectBlock);
  const clearBlock = useCombinatorStore((s) => s.clearBlock);
  const selectedBlockId = useCombinatorStore((s) => s.selectedBlockId);
  const targetColumnId = useCombinatorStore((s) => s.targetColumnId);
  const selectTargetColumn = useCombinatorStore((s) => s.selectTargetColumn);

  if (!column.block) {
    const isTarget = targetColumnId === column.id;
    return (
      <button
        onClick={() => selectTargetColumn(isTarget ? null : column.id)}
        className={`flex min-h-[80px] w-full items-center justify-center border border-dashed text-sm transition-colors ${
          isTarget
            ? 'border-blue-500 bg-blue-950/20 text-blue-400'
            : 'border-gray-700 text-gray-500 hover:border-blue-500 hover:text-blue-400'
        }`}
      >
        {isTarget ? '← 왼쪽 목록에서 선택' : '+ 컴포넌트 추가'}
      </button>
    );
  }

  const meta = registry.getById(column.block.componentId);
  if (!meta) return null;

  const Component = meta.component;
  const isSelected = selectedBlockId === column.block.id;

  return (
    <div
      className={`relative cursor-pointer rounded border-2 ${isSelected ? 'border-blue-500' : 'border-transparent'}`}
      onClick={() => selectBlock(column.block!.id)}
    >
      <button
        onClick={(e) => { e.stopPropagation(); clearBlock(column.id); }}
        className="absolute right-1 top-1 z-10 rounded bg-gray-800 px-1.5 py-0.5 text-xs text-red-400 hover:text-red-300"
      >
        ✕
      </button>
      <Component {...column.block.props} />
    </div>
  );
}

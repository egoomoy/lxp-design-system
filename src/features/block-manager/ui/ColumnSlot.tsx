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

  if (!column.block) {
    return (
      <div className="flex min-h-[80px] items-center justify-center border border-dashed border-gray-700 text-sm text-gray-500">
        빈 열
      </div>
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

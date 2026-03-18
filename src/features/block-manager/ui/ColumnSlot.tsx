import { useState } from 'react';
import { registry } from '@/entities/component-registry';
import { useCombinatorStore } from '../store/combinator-store';
import type { Column } from '../store/combinator-store';

interface Props {
  column: Column;
}

export function ColumnSlot({ column }: Props) {
  const selectBlock = useCombinatorStore((s) => s.selectBlock);
  const clearBlock = useCombinatorStore((s) => s.clearBlock);
  const setBlock = useCombinatorStore((s) => s.setBlock);
  const selectedBlockId = useCombinatorStore((s) => s.selectedBlockId);
  const [showPicker, setShowPicker] = useState(false);

  if (!column.block) {
    return (
      <div className="relative">
        <button
          onClick={() => setShowPicker(!showPicker)}
          className="flex min-h-[80px] w-full items-center justify-center border border-dashed border-gray-700 text-sm text-gray-500 transition-colors hover:border-blue-500 hover:text-blue-400"
        >
          + 컴포넌트 추가
        </button>
        {showPicker && (
          <div className="absolute left-0 top-full z-20 mt-1 max-h-64 w-full overflow-y-auto rounded-lg border border-gray-700 bg-gray-900 shadow-xl">
            {registry.getCategories().map((cat) => (
              <div key={cat}>
                <div className="sticky top-0 bg-gray-800 px-3 py-1 text-xs font-semibold capitalize text-gray-400">{cat}</div>
                {registry.getByCategory(cat).map((meta) => (
                  <button
                    key={meta.id}
                    onClick={() => { setBlock(column.id, meta.id); setShowPicker(false); }}
                    className="w-full px-3 py-1.5 text-left text-sm text-gray-300 hover:bg-gray-800 hover:text-white"
                  >
                    {meta.name}
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}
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

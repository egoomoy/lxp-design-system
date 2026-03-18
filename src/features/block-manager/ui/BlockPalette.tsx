import { registry } from '@/entities/component-registry';
import { useCombinatorStore } from '../store/combinator-store';

export function BlockPalette() {
  const addRow = useCombinatorStore((s) => s.addRow);
  const setBlock = useCombinatorStore((s) => s.setBlock);
  const targetColumnId = useCombinatorStore((s) => s.targetColumnId);
  const selectTargetColumn = useCombinatorStore((s) => s.selectTargetColumn);

  const handleAddBlock = (componentId: string) => {
    if (targetColumnId) {
      setBlock(targetColumnId, componentId);
      selectTargetColumn(null);
    } else {
      addRow(1);
      const rows = useCombinatorStore.getState().rows;
      const lastRow = rows[rows.length - 1];
      setBlock(lastRow.columns[0].id, componentId);
    }
  };

  const categories = registry.getCategories();

  return (
    <div className="w-56 shrink-0 overflow-y-auto border-r border-gray-800 bg-gray-950 p-3">
      <h2 className="mb-3 text-xs font-bold uppercase text-gray-500">블록 목록</h2>
      {targetColumnId && (
        <div className="mb-3 rounded-md border border-blue-500 bg-blue-950/30 px-3 py-2 text-xs text-blue-300">
          빈 열이 선택됨 — 아래에서 컴포넌트를 클릭하세요
          <button
            onClick={() => selectTargetColumn(null)}
            className="ml-2 text-blue-400 hover:text-white"
          >
            취소
          </button>
        </div>
      )}
      {categories.map((category) => (
        <div key={category} className="mb-4">
          <h3 className="mb-1 text-xs font-semibold capitalize text-gray-600">{category}</h3>
          {registry.getByCategory(category).map((meta) => (
            <button
              key={meta.id}
              onClick={() => handleAddBlock(meta.id)}
              className={`mb-1 w-full rounded-md border px-3 py-2 text-left text-sm transition-colors ${
                targetColumnId
                  ? 'border-blue-500 bg-blue-950/20 text-blue-300 hover:bg-blue-900/30 hover:text-white'
                  : 'border-gray-700 bg-gray-900 text-gray-300 hover:border-blue-500 hover:text-white'
              }`}
            >
              {meta.name}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

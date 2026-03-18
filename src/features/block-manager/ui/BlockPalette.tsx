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
    <div className="w-56 shrink-0 overflow-y-auto border-r border-gray-200 bg-white p-3">
      <h2 className="mb-3 text-xs font-bold uppercase text-gray-500">블록 목록</h2>
      {targetColumnId && (
        <div className="mb-3 rounded-md border border-blue-500 bg-blue-50 px-3 py-2 text-xs text-blue-600">
          빈 열이 선택됨 — 아래에서 컴포넌트를 클릭하세요
          <button
            onClick={() => selectTargetColumn(null)}
            className="ml-2 text-blue-600 hover:text-gray-900"
          >
            취소
          </button>
        </div>
      )}
      {categories.map((category) => (
        <div key={category} className="mb-4">
          <h3 className="mb-1 text-xs font-semibold capitalize text-gray-400">{category}</h3>
          {registry.getByCategory(category).map((meta) => (
            <button
              key={meta.id}
              onClick={() => handleAddBlock(meta.id)}
              className={`mb-1 w-full rounded-md border px-3 py-2 text-left text-sm transition-colors ${
                targetColumnId
                  ? 'border-blue-500 bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-gray-900'
                  : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-blue-500 hover:text-gray-900'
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

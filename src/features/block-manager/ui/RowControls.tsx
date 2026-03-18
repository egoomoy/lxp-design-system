import { useCombinatorStore } from '../store/combinator-store';

interface Props {
  rowId: string;
  columnCount: number;
}

export function RowControls({ rowId, columnCount }: Props) {
  const { moveRow, removeRow, addColumn } = useCombinatorStore();

  return (
    <div className="flex items-center gap-1 bg-gray-800 px-3 py-1 text-xs text-gray-300">
      <span className="text-gray-500">{columnCount}열</span>
      <button onClick={() => addColumn(rowId)} className="ml-2 hover:text-white">+ 열</button>
      <span className="mx-1 text-gray-600">|</span>
      <button onClick={() => moveRow(rowId, 'up')} className="hover:text-white">↑</button>
      <button onClick={() => moveRow(rowId, 'down')} className="hover:text-white">↓</button>
      <button onClick={() => removeRow(rowId)} className="ml-auto text-red-400 hover:text-red-300">✕</button>
    </div>
  );
}

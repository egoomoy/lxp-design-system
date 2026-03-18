import { useCombinatorStore } from '../store/combinator-store';

interface Props {
  rowId: string;
  columnCount: number;
  columnRatios: number[];
}

const RATIO_PRESETS: Record<number, { label: string; ratios: number[] }[]> = {
  2: [
    { label: '1:1', ratios: [1, 1] },
    { label: '2:1', ratios: [2, 1] },
    { label: '1:2', ratios: [1, 2] },
    { label: '3:1', ratios: [3, 1] },
    { label: '1:3', ratios: [1, 3] },
  ],
  3: [
    { label: '1:1:1', ratios: [1, 1, 1] },
    { label: '2:1:1', ratios: [2, 1, 1] },
    { label: '1:2:1', ratios: [1, 2, 1] },
    { label: '1:1:2', ratios: [1, 1, 2] },
  ],
  4: [
    { label: '1:1:1:1', ratios: [1, 1, 1, 1] },
    { label: '2:1:1:1', ratios: [2, 1, 1, 1] },
  ],
};

function ratiosEqual(a: number[], b: number[]) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

export function RowControls({ rowId, columnCount, columnRatios }: Props) {
  const { moveRow, removeRow, addColumn, setColumnRatios } = useCombinatorStore();
  const presets = RATIO_PRESETS[columnCount];

  return (
    <div className="flex items-center gap-1 bg-gray-100 px-3 py-1 text-xs text-gray-600">
      <span className="text-gray-500">{columnCount}열</span>
      <button onClick={() => addColumn(rowId)} className="ml-2 hover:text-gray-900">+ 열</button>
      {presets && (
        <>
          <span className="mx-1 text-gray-400">|</span>
          <span className="text-gray-500">비율</span>
          {presets.map((p) => (
            <button
              key={p.label}
              onClick={() => setColumnRatios(rowId, p.ratios)}
              className={`rounded px-1.5 py-0.5 ${
                ratiosEqual(columnRatios, p.ratios)
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {p.label}
            </button>
          ))}
        </>
      )}
      <span className="mx-1 text-gray-400">|</span>
      <button onClick={() => moveRow(rowId, 'up')} className="hover:text-gray-900">↑</button>
      <button onClick={() => moveRow(rowId, 'down')} className="hover:text-gray-900">↓</button>
      <button onClick={() => removeRow(rowId)} className="ml-auto text-red-400 hover:text-red-300">✕</button>
    </div>
  );
}

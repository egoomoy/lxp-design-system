import { useCombinatorStore } from '../store/combinator-store';
import type { Row } from '../store/combinator-store';

interface Props {
  row: Row;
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

export function RowControls({ row }: Props) {
  const { moveRow, removeRow, addColumn, setColumnRatios, setRowBgColor, toggleColumnSticky } = useCombinatorStore();
  const presets = RATIO_PRESETS[row.columns.length];

  return (
    <div className="flex flex-wrap items-center gap-1 bg-gray-100 px-3 py-1 text-xs text-gray-600">
      <span className="text-gray-500">{row.columns.length}열</span>
      <button onClick={() => addColumn(row.id)} className="ml-1 hover:text-gray-900">+ 열</button>

      {presets && (
        <>
          <span className="mx-1 text-gray-300">|</span>
          {presets.map((p) => (
            <button
              key={p.label}
              onClick={() => setColumnRatios(row.id, p.ratios)}
              className={`rounded px-1.5 py-0.5 ${
                ratiosEqual(row.columnRatios, p.ratios)
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {p.label}
            </button>
          ))}
        </>
      )}

      <span className="mx-1 text-gray-300">|</span>
      <button
        onClick={() => setRowBgColor(row.id, row.bgColor === 'white' ? 'gray' : 'white')}
        className={`rounded px-1.5 py-0.5 ${row.bgColor === 'gray' ? 'bg-gray-300 text-gray-700' : 'text-gray-500 hover:text-gray-900'}`}
      >
        배경 {row.bgColor === 'gray' ? '회색' : '흰색'}
      </button>

      {row.columns.length >= 2 && (
        <>
          <span className="mx-1 text-gray-300">|</span>
          {row.columns.map((col, i) => (
            <button
              key={col.id}
              onClick={() => toggleColumnSticky(row.id, col.id)}
              className={`rounded px-1.5 py-0.5 ${col.sticky ? 'bg-amber-100 text-amber-700' : 'text-gray-500 hover:text-gray-900'}`}
            >
              {i + 1}열 {col.sticky ? '고정' : '스크롤'}
            </button>
          ))}
        </>
      )}

      <span className="mx-1 text-gray-300">|</span>
      <button onClick={() => moveRow(row.id, 'up')} className="hover:text-gray-900">↑</button>
      <button onClick={() => moveRow(row.id, 'down')} className="hover:text-gray-900">↓</button>
      <button onClick={() => removeRow(row.id)} className="ml-auto text-red-400 hover:text-red-300">✕</button>
    </div>
  );
}

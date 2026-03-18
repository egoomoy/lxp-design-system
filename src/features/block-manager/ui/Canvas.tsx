import { useCombinatorStore } from '../store/combinator-store';
import { RowControls } from './RowControls';
import { ColumnSlot } from './ColumnSlot';

export function Canvas() {
  const rows = useCombinatorStore((s) => s.rows);
  const addRow = useCombinatorStore((s) => s.addRow);
  const removeColumn = useCombinatorStore((s) => s.removeColumn);

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-4">
      <h2 className="mb-3 text-xs font-bold uppercase text-gray-500">캔버스</h2>
      {rows.map((row) => (
        <div
          key={row.id}
          className={`mb-3 overflow-hidden rounded-lg border border-gray-200 ${row.bgColor === 'gray' ? 'bg-gray-50' : 'bg-white'}`}
        >
          <RowControls row={row} />
          <div
            className="grid gap-px bg-gray-200"
            style={{ gridTemplateColumns: row.columnRatios.map((r) => `${r}fr`).join(' ') }}
          >
            {row.columns.map((col) => (
              <div
                key={col.id}
                className={`flex flex-col p-2 ${row.bgColor === 'gray' ? 'bg-gray-50' : 'bg-white'}`}
              >
                <div className="flex-1">
                  <ColumnSlot column={col} />
                </div>
                {row.columns.length > 1 && (
                  <button
                    onClick={() => removeColumn(row.id, col.id)}
                    className="mt-1 w-full rounded bg-gray-100 py-0.5 text-[10px] text-gray-500 transition-colors hover:text-red-400"
                  >
                    열 제거
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
      <button
        onClick={() => addRow()}
        className="w-full rounded-lg border-2 border-dashed border-gray-200 py-4 text-sm text-gray-500 transition-colors hover:border-gray-400 hover:text-gray-600"
      >
        + Row 추가
      </button>
    </div>
  );
}

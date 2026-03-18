import { useCombinatorStore } from '../store/combinator-store';
import { RowControls } from './RowControls';
import { ColumnSlot } from './ColumnSlot';

export function Canvas() {
  const rows = useCombinatorStore((s) => s.rows);
  const addRow = useCombinatorStore((s) => s.addRow);
  const removeColumn = useCombinatorStore((s) => s.removeColumn);

  return (
    <div className="flex-1 overflow-y-auto bg-gray-950 p-4">
      <h2 className="mb-3 text-xs font-bold uppercase text-gray-500">캔버스</h2>
      {rows.map((row) => (
        <div key={row.id} className="mb-3 overflow-hidden rounded-lg border border-gray-700">
          <RowControls rowId={row.id} columnCount={row.columns.length} columnRatios={row.columnRatios} />
          <div
            className="grid gap-px bg-gray-700"
            style={{ gridTemplateColumns: row.columnRatios.map((r) => `${r}fr`).join(' ') }}
          >
            {row.columns.map((col) => (
              <div key={col.id} className="flex flex-col bg-gray-900 p-2">
                <div className="flex-1">
                  <ColumnSlot column={col} />
                </div>
                {row.columns.length > 1 && (
                  <button
                    onClick={() => removeColumn(row.id, col.id)}
                    className="mt-1 w-full rounded bg-gray-800 py-0.5 text-[10px] text-gray-500 transition-colors hover:text-red-400"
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
        className="w-full rounded-lg border-2 border-dashed border-gray-700 py-4 text-sm text-gray-500 transition-colors hover:border-gray-500 hover:text-gray-300"
      >
        + Row 추가
      </button>
    </div>
  );
}

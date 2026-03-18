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
          <RowControls rowId={row.id} columnCount={row.columns.length} />
          <div
            className="grid gap-px bg-gray-700"
            style={{ gridTemplateColumns: row.columnRatios.map((r) => `${r}fr`).join(' ') }}
          >
            {row.columns.map((col) => (
              <div key={col.id} className="relative bg-gray-900 p-2">
                {row.columns.length > 1 && (
                  <button
                    onClick={() => removeColumn(row.id, col.id)}
                    className="absolute right-1 top-1 z-10 rounded bg-gray-800 px-1 py-0.5 text-[10px] text-gray-500 hover:text-red-400"
                    title="열 삭제"
                  >
                    ✕열
                  </button>
                )}
                <ColumnSlot column={col} />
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

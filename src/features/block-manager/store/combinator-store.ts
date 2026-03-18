import { create } from 'zustand';

export interface Row {
  id: string;
  columns: Column[];
  columnRatios: number[];
}

export interface Column {
  id: string;
  block: Block | null;
}

export interface Block {
  id: string;
  componentId: string;
  props: Record<string, unknown>;
}

interface CombinatorState {
  rows: Row[];
  selectedBlockId: string | null;
  targetColumnId: string | null;
  addRow: (columnCount?: number) => void;
  addColumn: (rowId: string) => void;
  removeColumn: (rowId: string, colId: string) => void;
  removeRow: (rowId: string) => void;
  setBlock: (colId: string, componentId: string) => void;
  clearBlock: (colId: string) => void;
  updateProps: (blockId: string, props: Record<string, unknown>) => void;
  moveRow: (rowId: string, direction: 'up' | 'down') => void;
  setColumnRatios: (rowId: string, ratios: number[]) => void;
  selectBlock: (blockId: string | null) => void;
  selectTargetColumn: (colId: string | null) => void;
}

let nextId = 0;
const uid = () => String(++nextId);

export const useCombinatorStore = create<CombinatorState>((set) => ({
  rows: [],
  selectedBlockId: null,
  targetColumnId: null,

  addRow: (columnCount = 1) =>
    set((state) => ({
      rows: [
        ...state.rows,
        {
          id: uid(),
          columns: Array.from({ length: columnCount }, () => ({ id: uid(), block: null })),
          columnRatios: Array(columnCount).fill(1),
        },
      ],
    })),

  addColumn: (rowId) =>
    set((state) => ({
      rows: state.rows.map((row) =>
        row.id === rowId
          ? {
              ...row,
              columns: [...row.columns, { id: uid(), block: null }],
              columnRatios: [...row.columnRatios, 1],
            }
          : row,
      ),
    })),

  removeColumn: (rowId, colId) =>
    set((state) => ({
      rows: state.rows.map((row) => {
        if (row.id !== rowId) return row;
        const idx = row.columns.findIndex((c) => c.id === colId);
        if (idx === -1) return row;
        return {
          ...row,
          columns: row.columns.filter((c) => c.id !== colId),
          columnRatios: row.columnRatios.filter((_, i) => i !== idx),
        };
      }),
    })),

  removeRow: (rowId) =>
    set((state) => ({
      rows: state.rows.filter((row) => row.id !== rowId),
    })),

  setBlock: (colId, componentId) =>
    set((state) => ({
      rows: state.rows.map((row) => ({
        ...row,
        columns: row.columns.map((col) =>
          col.id === colId
            ? { ...col, block: { id: uid(), componentId, props: {} } }
            : col,
        ),
      })),
    })),

  clearBlock: (colId) =>
    set((state) => ({
      rows: state.rows.map((row) => ({
        ...row,
        columns: row.columns.map((col) =>
          col.id === colId ? { ...col, block: null } : col,
        ),
      })),
    })),

  updateProps: (blockId, newProps) =>
    set((state) => ({
      rows: state.rows.map((row) => ({
        ...row,
        columns: row.columns.map((col) =>
          col.block?.id === blockId
            ? { ...col, block: { ...col.block, props: { ...col.block.props, ...newProps } } }
            : col,
        ),
      })),
    })),

  moveRow: (rowId, direction) =>
    set((state) => {
      const idx = state.rows.findIndex((r) => r.id === rowId);
      if (idx === -1) return state;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= state.rows.length) return state;
      const rows = [...state.rows];
      [rows[idx], rows[targetIdx]] = [rows[targetIdx], rows[idx]];
      return { rows };
    }),

  setColumnRatios: (rowId, ratios) =>
    set((state) => ({
      rows: state.rows.map((row) =>
        row.id === rowId && ratios.length === row.columns.length
          ? { ...row, columnRatios: ratios }
          : row,
      ),
    })),

  selectBlock: (blockId) => set({ selectedBlockId: blockId }),
  selectTargetColumn: (colId) => set({ targetColumnId: colId }),
}));

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Row {
  id: string;
  columns: Column[];
  columnRatios: number[];
  bgColor: 'white' | 'gray';
}

export interface Column {
  id: string;
  blocks: Block[];
  sticky: boolean;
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
  addBlock: (colId: string, componentId: string) => void;
  removeBlock: (colId: string, blockId: string) => void;
  updateProps: (blockId: string, props: Record<string, unknown>) => void;
  moveBlock: (colId: string, blockId: string, direction: 'up' | 'down') => void;
  moveRow: (rowId: string, direction: 'up' | 'down') => void;
  setColumnRatios: (rowId: string, ratios: number[]) => void;
  setRowBgColor: (rowId: string, bgColor: 'white' | 'gray') => void;
  toggleColumnSticky: (rowId: string, colId: string) => void;
  selectBlock: (blockId: string | null) => void;
  selectTargetColumn: (colId: string | null) => void;
}

let nextId = 0;
const uid = () => String(++nextId);

function mapColumns(rows: Row[], colId: string, fn: (col: Column) => Column): Row[] {
  return rows.map((row) => ({
    ...row,
    columns: row.columns.map((col) => (col.id === colId ? fn(col) : col)),
  }));
}

export const useCombinatorStore = create<CombinatorState>()(
  persist(
    (set) => ({
  rows: [],
  selectedBlockId: null,
  targetColumnId: null,

  addRow: (columnCount = 1) =>
    set((state) => ({
      rows: [
        ...state.rows,
        {
          id: uid(),
          columns: Array.from({ length: columnCount }, () => ({ id: uid(), blocks: [], sticky: false })),
          columnRatios: Array(columnCount).fill(1),
          bgColor: 'white' as const,
        },
      ],
    })),

  addColumn: (rowId) =>
    set((state) => ({
      rows: state.rows.map((row) =>
        row.id === rowId
          ? {
              ...row,
              columns: [...row.columns, { id: uid(), blocks: [], sticky: false }],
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

  addBlock: (colId, componentId) =>
    set((state) => ({
      rows: mapColumns(state.rows, colId, (col) => ({
        ...col,
        blocks: [...col.blocks, { id: uid(), componentId, props: {} }],
      })),
    })),

  removeBlock: (colId, blockId) =>
    set((state) => ({
      rows: mapColumns(state.rows, colId, (col) => ({
        ...col,
        blocks: col.blocks.filter((b) => b.id !== blockId),
      })),
    })),

  updateProps: (blockId, newProps) =>
    set((state) => ({
      rows: state.rows.map((row) => ({
        ...row,
        columns: row.columns.map((col) => ({
          ...col,
          blocks: col.blocks.map((b) =>
            b.id === blockId ? { ...b, props: { ...b.props, ...newProps } } : b,
          ),
        })),
      })),
    })),

  moveBlock: (colId, blockId, direction) =>
    set((state) => ({
      rows: mapColumns(state.rows, colId, (col) => {
        const idx = col.blocks.findIndex((b) => b.id === blockId);
        if (idx === -1) return col;
        const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (targetIdx < 0 || targetIdx >= col.blocks.length) return col;
        const blocks = [...col.blocks];
        [blocks[idx], blocks[targetIdx]] = [blocks[targetIdx], blocks[idx]];
        return { ...col, blocks };
      }),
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

  setRowBgColor: (rowId, bgColor) =>
    set((state) => ({
      rows: state.rows.map((row) => (row.id === rowId ? { ...row, bgColor } : row)),
    })),

  toggleColumnSticky: (rowId, colId) =>
    set((state) => ({
      rows: state.rows.map((row) =>
        row.id === rowId
          ? {
              ...row,
              columns: row.columns.map((col) =>
                col.id === colId ? { ...col, sticky: !col.sticky } : col,
              ),
            }
          : row,
      ),
    })),

  selectBlock: (blockId) => set({ selectedBlockId: blockId }),
  selectTargetColumn: (colId) => set({ targetColumnId: colId }),
}),
    {
      name: 'combinator-store',
      partialize: (state) => ({ rows: state.rows }),
    },
  ),
);

import { describe, it, expect, beforeEach } from 'vitest';
import { useCombinatorStore } from './combinator-store';

describe('CombinatorStore', () => {
  beforeEach(() => {
    useCombinatorStore.setState({ rows: [], selectedBlockId: null, targetColumnId: null });
  });

  it('addRow creates a row with 1 column by default', () => {
    useCombinatorStore.getState().addRow();
    const { rows } = useCombinatorStore.getState();
    expect(rows).toHaveLength(1);
    expect(rows[0].columns).toHaveLength(1);
    expect(rows[0].columnRatios).toEqual([1]);
    expect(rows[0].bgColor).toBe('white');
    expect(rows[0].columns[0].blocks).toEqual([]);
    expect(rows[0].columns[0].sticky).toBe(false);
  });

  it('addRow creates a row with N columns', () => {
    useCombinatorStore.getState().addRow(3);
    const { rows } = useCombinatorStore.getState();
    expect(rows[0].columns).toHaveLength(3);
    expect(rows[0].columnRatios).toEqual([1, 1, 1]);
  });

  it('addColumn appends a column to a row', () => {
    useCombinatorStore.getState().addRow();
    const rowId = useCombinatorStore.getState().rows[0].id;
    useCombinatorStore.getState().addColumn(rowId);
    const row = useCombinatorStore.getState().rows[0];
    expect(row.columns).toHaveLength(2);
    expect(row.columnRatios).toEqual([1, 1]);
  });

  it('removeColumn removes a column and its ratio', () => {
    useCombinatorStore.getState().addRow(3);
    const row = useCombinatorStore.getState().rows[0];
    useCombinatorStore.getState().removeColumn(row.id, row.columns[1].id);
    const updated = useCombinatorStore.getState().rows[0];
    expect(updated.columns).toHaveLength(2);
    expect(updated.columnRatios).toEqual([1, 1]);
  });

  it('removeRow removes a row', () => {
    useCombinatorStore.getState().addRow();
    useCombinatorStore.getState().addRow();
    const rowId = useCombinatorStore.getState().rows[0].id;
    useCombinatorStore.getState().removeRow(rowId);
    expect(useCombinatorStore.getState().rows).toHaveLength(1);
  });

  it('addBlock adds a block to a column', () => {
    useCombinatorStore.getState().addRow();
    const colId = useCombinatorStore.getState().rows[0].columns[0].id;
    useCombinatorStore.getState().addBlock(colId, 'course-card');
    const col = useCombinatorStore.getState().rows[0].columns[0];
    expect(col.blocks).toHaveLength(1);
    expect(col.blocks[0].componentId).toBe('course-card');
  });

  it('addBlock allows multiple blocks per column', () => {
    useCombinatorStore.getState().addRow();
    const colId = useCombinatorStore.getState().rows[0].columns[0].id;
    useCombinatorStore.getState().addBlock(colId, 'course-card');
    useCombinatorStore.getState().addBlock(colId, 'hero-banner');
    const col = useCombinatorStore.getState().rows[0].columns[0];
    expect(col.blocks).toHaveLength(2);
    expect(col.blocks[0].componentId).toBe('course-card');
    expect(col.blocks[1].componentId).toBe('hero-banner');
  });

  it('removeBlock removes a specific block from a column', () => {
    useCombinatorStore.getState().addRow();
    const colId = useCombinatorStore.getState().rows[0].columns[0].id;
    useCombinatorStore.getState().addBlock(colId, 'a');
    useCombinatorStore.getState().addBlock(colId, 'b');
    const blockId = useCombinatorStore.getState().rows[0].columns[0].blocks[0].id;
    useCombinatorStore.getState().removeBlock(colId, blockId);
    const col = useCombinatorStore.getState().rows[0].columns[0];
    expect(col.blocks).toHaveLength(1);
    expect(col.blocks[0].componentId).toBe('b');
  });

  it('updateProps updates block props', () => {
    useCombinatorStore.getState().addRow();
    const colId = useCombinatorStore.getState().rows[0].columns[0].id;
    useCombinatorStore.getState().addBlock(colId, 'course-card');
    const blockId = useCombinatorStore.getState().rows[0].columns[0].blocks[0].id;
    useCombinatorStore.getState().updateProps(blockId, { title: 'New Title' });
    const block = useCombinatorStore.getState().rows[0].columns[0].blocks[0];
    expect(block.props.title).toBe('New Title');
  });

  it('moveBlock reorders blocks within a column', () => {
    useCombinatorStore.getState().addRow();
    const colId = useCombinatorStore.getState().rows[0].columns[0].id;
    useCombinatorStore.getState().addBlock(colId, 'a');
    useCombinatorStore.getState().addBlock(colId, 'b');
    const firstBlockId = useCombinatorStore.getState().rows[0].columns[0].blocks[0].id;
    useCombinatorStore.getState().moveBlock(colId, firstBlockId, 'down');
    const col = useCombinatorStore.getState().rows[0].columns[0];
    expect(col.blocks[0].componentId).toBe('b');
    expect(col.blocks[1].componentId).toBe('a');
  });

  it('moveRow swaps row position', () => {
    useCombinatorStore.getState().addRow();
    useCombinatorStore.getState().addRow();
    const firstId = useCombinatorStore.getState().rows[0].id;
    useCombinatorStore.getState().moveRow(firstId, 'down');
    expect(useCombinatorStore.getState().rows[1].id).toBe(firstId);
  });

  it('setColumnRatios updates ratios', () => {
    useCombinatorStore.getState().addRow(2);
    const rowId = useCombinatorStore.getState().rows[0].id;
    useCombinatorStore.getState().setColumnRatios(rowId, [2, 1]);
    expect(useCombinatorStore.getState().rows[0].columnRatios).toEqual([2, 1]);
  });

  it('setColumnRatios rejects mismatched length', () => {
    useCombinatorStore.getState().addRow(2);
    const rowId = useCombinatorStore.getState().rows[0].id;
    useCombinatorStore.getState().setColumnRatios(rowId, [1, 1, 1]);
    expect(useCombinatorStore.getState().rows[0].columnRatios).toEqual([1, 1]);
  });

  it('setRowBgColor changes row background', () => {
    useCombinatorStore.getState().addRow();
    const rowId = useCombinatorStore.getState().rows[0].id;
    useCombinatorStore.getState().setRowBgColor(rowId, 'gray');
    expect(useCombinatorStore.getState().rows[0].bgColor).toBe('gray');
  });

  it('toggleColumnSticky toggles sticky state', () => {
    useCombinatorStore.getState().addRow(2);
    const row = useCombinatorStore.getState().rows[0];
    useCombinatorStore.getState().toggleColumnSticky(row.id, row.columns[1].id);
    expect(useCombinatorStore.getState().rows[0].columns[1].sticky).toBe(true);
    useCombinatorStore.getState().toggleColumnSticky(row.id, row.columns[1].id);
    expect(useCombinatorStore.getState().rows[0].columns[1].sticky).toBe(false);
  });
});

import { describe, it, expect, beforeEach } from 'vitest';
import { useCombinatorStore } from './combinator-store';

describe('CombinatorStore', () => {
  beforeEach(() => {
    useCombinatorStore.setState({ rows: [], selectedBlockId: null });
  });

  it('addRow creates a row with 1 column by default', () => {
    useCombinatorStore.getState().addRow();
    const { rows } = useCombinatorStore.getState();
    expect(rows).toHaveLength(1);
    expect(rows[0].columns).toHaveLength(1);
    expect(rows[0].columnRatios).toEqual([1]);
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

  it('setBlock places a component in a column', () => {
    useCombinatorStore.getState().addRow();
    const colId = useCombinatorStore.getState().rows[0].columns[0].id;
    useCombinatorStore.getState().setBlock(colId, 'course-card');
    const col = useCombinatorStore.getState().rows[0].columns[0];
    expect(col.block).not.toBeNull();
    expect(col.block!.componentId).toBe('course-card');
  });

  it('clearBlock removes a block from a column', () => {
    useCombinatorStore.getState().addRow();
    const colId = useCombinatorStore.getState().rows[0].columns[0].id;
    useCombinatorStore.getState().setBlock(colId, 'course-card');
    useCombinatorStore.getState().clearBlock(colId);
    const col = useCombinatorStore.getState().rows[0].columns[0];
    expect(col.block).toBeNull();
  });

  it('updateProps updates block props', () => {
    useCombinatorStore.getState().addRow();
    const colId = useCombinatorStore.getState().rows[0].columns[0].id;
    useCombinatorStore.getState().setBlock(colId, 'course-card');
    const blockId = useCombinatorStore.getState().rows[0].columns[0].block!.id;
    useCombinatorStore.getState().updateProps(blockId, { title: 'New Title' });
    const block = useCombinatorStore.getState().rows[0].columns[0].block!;
    expect(block.props.title).toBe('New Title');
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
});

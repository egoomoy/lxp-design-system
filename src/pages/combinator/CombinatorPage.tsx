import { BlockPalette } from '@/features/block-manager/ui/BlockPalette';
import { Canvas } from '@/features/block-manager/ui/Canvas';
import { PropEditor } from '@/features/prop-editor/PropEditor';
import { CodeViewer } from '@/widgets/code-viewer/CodeViewer';
import { registry, ComponentRegistry } from '@/entities/component-registry';
import { useCombinatorStore } from '@/features/block-manager/store/combinator-store';
import { generatePageCode } from '@/features/code-generator/generate-code';

export function CombinatorPage() {
  const rows = useCombinatorStore((s) => s.rows);
  const selectedBlockId = useCombinatorStore((s) => s.selectedBlockId);
  const updateProps = useCombinatorStore((s) => s.updateProps);

  let selectedBlock: { componentId: string; props: Record<string, unknown>; id: string } | null = null;
  for (const row of rows) {
    for (const col of row.columns) {
      for (const block of col.blocks) {
        if (block.id === selectedBlockId) {
          selectedBlock = block;
        }
      }
    }
  }

  const selectedMeta = selectedBlock ? registry.getById(selectedBlock.componentId) : null;
  const code = generatePageCode(rows, registry as unknown as ComponentRegistry);

  return (
    <div className="flex" style={{ height: 'calc(100vh - 49px - 57px)' }}>
      <BlockPalette />
      <Canvas />
      <div className="w-72 shrink-0 overflow-y-auto border-l border-gray-200 bg-white p-3">
        <button
          onClick={() => window.open('/preview', '_blank')}
          className="mb-3 w-full rounded-lg bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-500"
        >
          미리보기
        </button>
        {selectedMeta && selectedBlock ? (
          <>
            <h2 className="mb-1 text-sm font-bold text-gray-900">{selectedMeta.name}</h2>
            <p className="mb-3 text-xs text-gray-500">{selectedMeta.description}</p>
            <PropEditor
              definitions={selectedMeta.props}
              values={selectedBlock.props}
              onChange={(name, value) => updateProps(selectedBlock!.id, { [name]: value })}
            />
          </>
        ) : (
          <p className="text-sm text-gray-500">블록을 선택하면 속성을 편집할 수 있습니다</p>
        )}
        <div className="mt-4 border-t border-gray-200 pt-4">
          <CodeViewer code={code} />
        </div>
      </div>
    </div>
  );
}

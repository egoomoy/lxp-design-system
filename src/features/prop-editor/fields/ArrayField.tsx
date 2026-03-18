import type { PropDefinition } from '@/entities/component-registry';

interface Props {
  definition: PropDefinition;
  value: unknown;
  onChange: (value: unknown[]) => void;
}

export function ArrayField({ definition, value, onChange }: Props) {
  const items = Array.isArray(value) ? value : [];

  return (
    <div className="mb-3">
      <label className="mb-1 block text-xs text-gray-400">
        {definition.label} ({items.length}개)
      </label>
      <textarea
        className="w-full rounded border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs text-gray-900 font-mono"
        rows={4}
        value={JSON.stringify(items, null, 2)}
        onChange={(e) => {
          try {
            onChange(JSON.parse(e.target.value));
          } catch {
            // invalid JSON, ignore
          }
        }}
      />
    </div>
  );
}

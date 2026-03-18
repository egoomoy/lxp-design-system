import type { PropDefinition } from '@/entities/component-registry';

interface Props {
  definition: PropDefinition;
  value: unknown;
  onChange: (value: boolean) => void;
}

export function BooleanField({ definition, value, onChange }: Props) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <input
        type="checkbox"
        className="rounded border-gray-700"
        checked={Boolean(value)}
        onChange={(e) => onChange(e.target.checked)}
      />
      <label className="text-xs text-gray-400">
        {definition.label}
      </label>
    </div>
  );
}

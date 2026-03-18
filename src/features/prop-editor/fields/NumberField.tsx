import type { PropDefinition } from '@/entities/component-registry';

interface Props {
  definition: PropDefinition;
  value: unknown;
  onChange: (value: number) => void;
}

export function NumberField({ definition, value, onChange }: Props) {
  return (
    <div className="mb-3">
      <label className="mb-1 block text-xs text-gray-400">
        {definition.label}
        {definition.required && <span className="ml-1 text-red-400">*</span>}
      </label>
      <input
        type="number"
        className="w-full rounded border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-900"
        value={Number(value ?? 0)}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

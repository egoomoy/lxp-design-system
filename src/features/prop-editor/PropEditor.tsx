import type { PropDefinition } from '@/entities/component-registry';
import { TextField } from './fields/TextField';
import { NumberField } from './fields/NumberField';
import { SelectField } from './fields/SelectField';
import { BooleanField } from './fields/BooleanField';
import { ImageField } from './fields/ImageField';
import { ArrayField } from './fields/ArrayField';

interface Props {
  definitions: PropDefinition[];
  values: Record<string, unknown>;
  onChange: (name: string, value: unknown) => void;
}

const FIELD_MAP: Record<string, React.ComponentType<any>> = {
  text: TextField,
  number: NumberField,
  select: SelectField,
  boolean: BooleanField,
  image: ImageField,
  richtext: TextField,
  array: ArrayField,
  object: ArrayField,
};

export function PropEditor({ definitions, values, onChange }: Props) {
  return (
    <div>
      {definitions.map((def) => {
        const Field = FIELD_MAP[def.type] ?? TextField;
        return (
          <Field
            key={def.name}
            definition={def}
            value={values[def.name] ?? def.defaultValue}
            onChange={(value: unknown) => onChange(def.name, value)}
          />
        );
      })}
    </div>
  );
}

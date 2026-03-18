import { useState } from 'react';
import { registry } from '@/entities/component-registry';
import type { ComponentMeta } from '@/entities/component-registry';
import { PropEditor } from '@/features/prop-editor/PropEditor';
import { generateComponentCode } from '@/features/code-generator/generate-component-code';
import { CodeViewer } from '@/widgets/code-viewer/CodeViewer';

export function CatalogPage() {
  const allComponents = registry.getAll();
  const categories = registry.getCategories();
  const [selectedId, setSelectedId] = useState<string>(allComponents[0]?.id ?? '');
  const [search, setSearch] = useState('');
  const [propsValues, setPropsValues] = useState<Record<string, Record<string, unknown>>>({});

  const selected = registry.getById(selectedId);

  const getProps = (meta: ComponentMeta) => {
    if (propsValues[meta.id]) return propsValues[meta.id];
    const defaults: Record<string, unknown> = {};
    for (const def of meta.props) {
      defaults[def.name] = def.defaultValue;
    }
    return defaults;
  };

  const handlePropChange = (name: string, value: unknown) => {
    if (!selected) return;
    setPropsValues((prev) => ({
      ...prev,
      [selected.id]: { ...getProps(selected), [name]: value },
    }));
  };

  const handleReset = () => {
    if (!selected) return;
    setPropsValues((prev) => {
      const next = { ...prev };
      delete next[selected.id];
      return next;
    });
  };

  const filteredComponents = search
    ? allComponents.filter((c) => c.name.includes(search) || c.id.includes(search.toLowerCase()))
    : allComponents;

  return (
    <div className="flex" style={{ height: 'calc(100vh - 49px - 57px)' }}>
      {/* Left: Component Tree */}
      <div className="w-52 shrink-0 overflow-y-auto border-r border-gray-200 bg-white p-3">
        <input
          type="text"
          placeholder="검색..."
          className="mb-3 w-full rounded border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-900"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {categories.map((cat) => {
          const components = filteredComponents.filter((c) => c.category === cat);
          if (components.length === 0) return null;
          return (
            <div key={cat} className="mb-3">
              <h3 className="mb-1 text-xs font-semibold capitalize text-gray-400">{cat}</h3>
              {components.map((meta) => (
                <button
                  key={meta.id}
                  onClick={() => setSelectedId(meta.id)}
                  className={`mb-0.5 w-full rounded px-2 py-1 text-left text-sm ${
                    selectedId === meta.id ? 'bg-blue-600/20 text-gray-900' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {meta.name}
                </button>
              ))}
            </div>
          );
        })}
      </div>

      {/* Center: Preview + Code */}
      {selected && (
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="border-b border-gray-200 bg-white px-6 py-4">
            <h1 className="text-xl font-bold text-gray-900">{selected.exportName}</h1>
            <p className="mt-1 text-sm text-gray-500">{selected.description}</p>
            <span className="mt-2 inline-block rounded-full bg-blue-600/20 px-3 py-0.5 text-xs capitalize text-blue-600">
              {selected.category}
            </span>
          </div>
          <div className="flex flex-1 items-center justify-center overflow-auto bg-gray-50 p-8">
            <selected.component {...getProps(selected)} />
          </div>
          <div className="border-t border-gray-200">
            <CodeViewer
              code={generateComponentCode(selected, getProps(selected), { includeImport: true })}
            />
          </div>
        </div>
      )}

      {/* Right: Props Playground */}
      {selected && (
        <div className="w-60 shrink-0 overflow-y-auto border-l border-gray-200 bg-white p-3">
          <h2 className="mb-3 text-xs font-bold uppercase text-gray-500">Props Playground</h2>
          <PropEditor
            definitions={selected.props}
            values={getProps(selected)}
            onChange={handlePropChange}
          />
          <button
            onClick={handleReset}
            className="mt-3 w-full rounded bg-gray-100 py-1.5 text-xs text-gray-500 hover:text-gray-900"
          >
            기본값으로 초기화
          </button>
        </div>
      )}
    </div>
  );
}

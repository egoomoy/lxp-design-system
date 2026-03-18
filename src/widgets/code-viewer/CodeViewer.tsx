import { useState } from 'react';
import { copyToClipboard } from '@/shared/lib/clipboard';

interface Props {
  code: string;
  language?: string;
}

export function CodeViewer({ code }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(code);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative rounded-lg border border-gray-700 bg-gray-900">
      <div className="flex items-center justify-between border-b border-gray-700 px-4 py-2">
        <span className="text-xs text-gray-400">Generated Code</span>
        <button
          onClick={handleCopy}
          className="rounded bg-blue-600 px-3 py-1 text-xs text-white transition-colors hover:bg-blue-500"
        >
          {copied ? '복사됨!' : '코드 복사'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed text-cyan-300">
        <code>{code}</code>
      </pre>
    </div>
  );
}

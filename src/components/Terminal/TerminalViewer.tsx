import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export interface TerminalViewerProps {
  title?: string;
  logs: string[];
  maxHeight?: string;
}

export const TerminalViewer: React.FC<TerminalViewerProps> = ({
  title = 'Pipeline Live Terminal',
  logs,
  maxHeight = '240px'
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(logs.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-100 dark:bg-yoonikon-dark-950 p-4 font-mono text-xs overflow-hidden shadow-inner flex flex-col">
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-2">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-slate-500 font-bold ml-1">{title}</span>
        </div>
        <button
          onClick={handleCopy}
          className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-1 transition"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          <span className="text-[10px]">{copied ? '복사됨' : '복사'}</span>
        </button>
      </div>
      <div
        style={{ maxHeight }}
        className="overflow-y-auto space-y-1 text-slate-800 dark:text-emerald-400 select-text leading-relaxed font-mono"
      >
        {logs.map((line, idx) => (
          <div key={idx} className="whitespace-pre-wrap">{line}</div>
        ))}
      </div>
    </div>
  );
};

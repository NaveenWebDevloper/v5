import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { DESIGN_SYSTEMS, DesignVersionId } from '../data/v5techData';

interface StudioSwitcherProps {
  activeVersion: DesignVersionId;
  onSelectVersion: (id: DesignVersionId) => void;
  onOpenTokens: () => void;
  isDarkSurface: boolean;
}

export const StudioSwitcher: React.FC<StudioSwitcherProps> = ({
  activeVersion,
  onSelectVersion,
  onOpenTokens,
  isDarkSurface,
}) => {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[96vw]">
      <div
        className={`flex items-center gap-1 p-1 rounded-xl border shadow-lg backdrop-blur-md transition-colors ${
          isDarkSurface
            ? 'bg-zinc-900/95 border-zinc-700/80 text-zinc-200'
            : 'bg-white/95 border-slate-200 text-slate-700'
        }`}
      >
        <span
          className={`hidden lg:inline-block px-2.5 text-[11px] font-medium whitespace-nowrap shrink-0 ${
            isDarkSurface ? 'text-zinc-400' : 'text-slate-500'
          }`}
        >
          V5 Tech Redesigns
        </span>

        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {DESIGN_SYSTEMS.map((sys) => {
            const active = sys.id === activeVersion;
            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => onSelectVersion(sys.id)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? isDarkSurface
                      ? 'bg-amber-500 text-zinc-950 shadow-xs'
                      : 'bg-slate-900 text-white shadow-xs'
                    : isDarkSurface
                      ? 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="font-mono mr-1.5 opacity-70">{sys.code}</span>
                <span>{sys.name}</span>
              </button>
            );
          })}
        </div>

        <div className={`w-px h-5 mx-1 shrink-0 ${isDarkSurface ? 'bg-zinc-700' : 'bg-slate-200'}`} />

        <button
          type="button"
          onClick={onOpenTokens}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            isDarkSurface
              ? 'text-amber-400 hover:bg-zinc-800'
              : 'text-blue-600 hover:bg-blue-50'
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Design Specs</span>
        </button>
      </div>
    </div>
  );
};

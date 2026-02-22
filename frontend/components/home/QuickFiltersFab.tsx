'use client';

import { useState } from 'react';

const chips = ['AI', 'Health', 'Environment', 'Governance', 'Education'];

export default function QuickFiltersFab() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="fixed bottom-8 right-8 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        onClick={() => setOpen((v) => !v)}
        title="Quick Filters"
        aria-label="Quick Filters"
      >
        ✨
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-end bg-slate-900/20 p-6" onClick={() => setOpen(false)}>
          <div
            className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-3 text-sm font-semibold text-slate-800">Quick Filters</p>
            <div className="flex flex-wrap gap-2">
              {chips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  className="rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-700 hover:border-blue-300 hover:bg-blue-50"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

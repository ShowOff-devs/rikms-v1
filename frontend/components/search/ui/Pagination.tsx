'use client';

import { useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type PaginationProps = {
  totalPages: number;
};

export default function Pagination({ totalPages }: PaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const currentPage = useMemo(() => {
    const raw = Number(params.get('page') ?? '1');
    if (Number.isNaN(raw) || raw < 1) {
      return 1;
    }
    return Math.min(raw, totalPages);
  }, [params, totalPages]);

  const setPage = (page: number) => {
    const next = new URLSearchParams(params.toString());
    next.set('page', String(page));
    router.push(`${pathname}?${next.toString()}`);
  };

  const pageItems = [1, 2, 3, 'ellipsis', totalPages] as const;

  return (
    <nav className="mt-8 flex items-center justify-between border-t border-slate-200 pt-4" aria-label="Pagination">
      <button
        type="button"
        onClick={() => setPage(Math.max(1, currentPage - 1))}
        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        disabled={currentPage <= 1}
      >
        <ChevronLeft className="h-4 w-4" />
        Previous
      </button>

      <div className="flex items-center gap-2">
        {pageItems.map((item, index) => {
          if (item === 'ellipsis') {
            return (
              <span key={`ellipsis-${index}`} className="px-2 text-sm text-slate-500">
                ...
              </span>
            );
          }

          const active = currentPage === item;

          return (
            <button
              key={item}
              type="button"
              onClick={() => setPage(item)}
              className={`h-9 min-w-9 rounded-md border px-3 text-sm transition ${
                active
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        disabled={currentPage >= totalPages}
      >
        Next
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}

'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import SearchHeader from '@/components/layout/SearchHeader';
import SearchSidebar from '@/components/layout/SearchSidebar';
import ResearchResultList from '@/components/search/ResearchResultList';
import Pagination from '@/components/search/ui/Pagination';
import { searchResults } from '@/lib/mock/searchResults';

const RESULTS_COUNT = 1587;
const PAGE_SIZE = 6;

export default function SearchPage() {
  const params = useSearchParams();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const currentPage = useMemo(() => {
    const raw = Number(params.get('page') ?? '1');
    if (Number.isNaN(raw) || raw < 1) {
      return 1;
    }
    return raw;
  }, [params]);

  const totalPages = Math.max(10, Math.ceil(searchResults.length / PAGE_SIZE));
  const start = (currentPage - 1) * PAGE_SIZE;
  const visibleResults = searchResults.slice(start, start + PAGE_SIZE);

  return (
    <div className="min-h-screen bg-slate-50">
      <SearchSidebar onCollapseChange={setSidebarCollapsed} />

      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-[220px]'}`}>
        <SearchHeader />

        <main className="px-8 py-6">
          <div className="mx-auto max-w-[900px]">
            <p className="text-sm font-semibold text-slate-700">{RESULTS_COUNT} Results</p>
            <ResearchResultList results={visibleResults} />
            <Pagination totalPages={totalPages} />
          </div>
        </main>
      </div>
    </div>
  );
}

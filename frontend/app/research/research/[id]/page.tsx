'use client';

import { useState } from 'react';
import SearchHeader from '@/components/layout/SearchHeader';
import SearchSidebar from '@/components/layout/SearchSidebar';

export default function ResearchDetailsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <SearchSidebar onCollapseChange={setSidebarCollapsed} />

      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-[220px]'}`}>
        <SearchHeader />

        <main className="px-8 py-6">
          <div className="mx-auto max-w-[900px] rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h1 className="text-xl font-semibold text-slate-900">Research details will appear here.</h1>
          </div>
        </main>
      </div>
    </div>
  );
}

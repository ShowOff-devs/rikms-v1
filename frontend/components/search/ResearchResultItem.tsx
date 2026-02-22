import Link from 'next/link';
import { Download, Eye, FilePlus2 } from 'lucide-react';
import type { SearchResult } from '@/lib/mock/searchResults';

type ResearchResultItemProps = {
  item: SearchResult;
};

function actionConfig(actionType: SearchResult['actionType']) {
  if (actionType === 'download') {
    return { label: 'Download', Icon: Download };
  }

  if (actionType === 'view') {
    return { label: 'View access option', Icon: Eye };
  }

  return { label: 'Request full-text', Icon: FilePlus2 };
}

export default function ResearchResultItem({ item }: ResearchResultItemProps) {
  const { label, Icon } = actionConfig(item.actionType);

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
        <div className="min-w-0 space-y-3">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-700">Article</span>
            <span className="inline-flex items-center gap-1">
              <span className={`h-2 w-2 rounded-full ${item.openAccess ? 'bg-emerald-500' : 'bg-slate-400'}`} />
              {item.openAccess ? 'Open Access' : 'Restricted'}
            </span>
          </div>

          <Link href={`/research/${item.id}`} className="block text-lg font-semibold leading-snug text-slate-900 hover:text-blue-700">
            {item.title}
          </Link>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
            <span>{item.date}</span>
            <span>•</span>
            <span>{item.citations} citations</span>
            <span>•</span>
            <span>{item.doi}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-700">
            {item.authors.map((author) => (
              <span key={author} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-300 text-[10px] font-semibold text-slate-700">
                  {author.charAt(0)}
                </span>
                {author}
              </span>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 items-start">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        </div>
      </div>
    </article>
  );
}

'use client';

import { FormEvent, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function SearchHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const initialQuery = useMemo(() => params.get('q') ?? '', [params]);
  const [query, setQuery] = useState(initialQuery);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const next = new URLSearchParams(params.toString());

    if (query.trim()) {
      next.set('q', query.trim());
    } else {
      next.delete('q');
    }

    next.delete('page');
    router.push(`${pathname}?${next.toString()}`);
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-8 py-4 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[900px] items-center justify-between gap-4">
        <Link href="/" className="text-xl font-bold text-blue-600">
          RIKMS
        </Link>

        <form onSubmit={onSubmit} className="flex w-full max-w-2xl items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 shadow-sm">
          <Search className="h-4 w-4 text-slate-500" />
          <input
            aria-label="Search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for research, journal, people, etc."
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
          <button
            type="submit"
            className="rounded-full bg-blue-600 p-2 text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>

        <Link href="/login">
          <Button className="whitespace-nowrap">Login</Button>
        </Link>
      </div>
    </header>
  );
}

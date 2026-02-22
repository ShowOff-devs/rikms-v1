'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function HeroSearch() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = encodeURIComponent(query.trim());
    router.push(`/search?q=${q}`);
  };

  return (
    <section className="mx-auto mt-14 max-w-4xl text-center">
      <h1 className="text-4xl font-bold leading-tight md:text-5xl">
        Regionwide Integrated Knowledge Management System (RIKMS)
      </h1>
      <form onSubmit={submit} className="mx-auto mt-8 flex max-w-3xl items-center gap-2 rounded-xl bg-white p-2 shadow-lg shadow-slate-200/70">
        <Input
          aria-label="Search"
          placeholder="Search for research, journal, people, etc."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border-0 shadow-none focus:ring-0"
        />
        <Button type="submit" className="h-11 w-12 px-0" aria-label="Search">
          🔍
        </Button>
      </form>
      <p className="mt-3 text-sm text-slate-500">Search published research across the region.</p>
    </section>
  );
}

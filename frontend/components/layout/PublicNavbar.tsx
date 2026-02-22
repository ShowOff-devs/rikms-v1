'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/ui/Button';

const links = [
  { label: 'Research', href: '/research' },
  { label: 'Categories', href: '/categories' },
  { label: 'Agencies', href: '/agencies' },
  { label: 'About', href: '/about' },
];

export default function PublicNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-blue-600">
          RIKMS
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition ${active ? 'text-blue-600 underline underline-offset-8' : 'text-slate-700 hover:text-blue-600'}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login"><Button>Login</Button></Link>
          <Link href="/register"><Button variant="outline">Register</Button></Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-md border border-slate-300 p-2 text-slate-700 md:hidden"
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="space-y-2 border-t border-slate-200 py-3 md:hidden">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="block text-sm font-medium text-slate-700" onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <div className="flex gap-2 pt-2">
            <Link href="/login" onClick={() => setOpen(false)}><Button className="w-full">Login</Button></Link>
            <Link href="/register" onClick={() => setOpen(false)}><Button variant="outline" className="w-full">Register</Button></Link>
          </div>
        </div>
      )}
    </header>
  );
}

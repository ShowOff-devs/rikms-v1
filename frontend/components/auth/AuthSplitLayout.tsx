import type { ReactNode } from 'react';
import Image from 'next/image';

type AuthSplitLayoutProps = {
  children: ReactNode;
};

export default function AuthSplitLayout({ children }: AuthSplitLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-100 lg:grid lg:grid-cols-5">
      <section className="relative col-span-3 min-h-[320px] overflow-hidden lg:min-h-screen">
        <Image
          src="/images/login-bg.jpg"
          alt="Research background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/55" />

        <div className="relative z-10 flex h-full flex-col justify-between p-6 text-white sm:p-10 lg:p-14">
          <div className="flex items-center gap-3">
            <Image src="/images/logo-1.png" alt="Logo 1" width={40} height={40} className="rounded-full border border-white/50 bg-white/90 p-1" />
            <Image src="/images/logo-2.png" alt="Logo 2" width={40} height={40} className="rounded-full border border-white/50 bg-white/90 p-1" />
          </div>

          <div className="max-w-xl space-y-5 pb-4">
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Regionwide Integrated Knowledge Management System (RIKMS)
            </h2>
            <p className="text-sm leading-relaxed text-slate-100 sm:text-base">
              Discover the best publications, articles, researches, created by our proud scholars in Region XI.
            </p>
          </div>
        </div>
      </section>

      <section className="col-span-2 flex min-h-[50vh] items-center justify-center bg-white px-6 py-10 sm:px-10 lg:min-h-screen lg:px-12">
        {children}
      </section>
    </div>
  );
}

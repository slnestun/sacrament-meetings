import { Suspense } from 'react';
import AuthControls from './AuthControls';
import HeaderDate from './HeaderDate';
import NavLinks from './NavLinks';

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#556b4f]">Riverside Ward</p>
          <HeaderDate />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Suspense fallback={<div className="h-9 w-40" aria-label="Loading navigation" />}>
            <NavLinks />
          </Suspense>
          <Suspense fallback={<div className="h-9 w-20" aria-label="Loading account controls" />}>
            <AuthControls />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

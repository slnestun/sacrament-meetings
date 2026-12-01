'use client';

import { useActionState } from 'react';
import { authenticate } from '@/lib/actions';

export default function LoginForm() {
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

  return (
    <form action={formAction} className="space-y-5 rounded-lg border border-[#ded8c9] bg-white p-6 shadow-sm">
      <div>
        <label htmlFor="email" className="font-medium">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required className="mt-1 w-full rounded border p-2" />
      </div>
      <div>
        <label htmlFor="password" className="font-medium">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" minLength={8} required className="mt-1 w-full rounded border p-2" />
      </div>
      <button type="submit" disabled={isPending} className="w-full rounded-md bg-[#556b4f] px-4 py-2 font-medium text-white disabled:opacity-60">
        {isPending ? 'Signing in...' : 'Sign in'}
      </button>
      {errorMessage && <p role="alert" className="text-sm text-red-700">{errorMessage}</p>}
    </form>
  );
}

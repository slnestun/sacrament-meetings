import type { Metadata } from 'next';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Sign in',
  description: 'Sign in to manage Riverside Ward sacrament meetings.',
};

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-md">
      <h1 className="font-serif text-3xl font-bold text-[#33443b]">Sign in</h1>
      <p className="mt-2 text-slate-700">Sign in to manage sacrament meetings.</p>
      <div className="mt-6"><LoginForm /></div>
    </section>
  );
}

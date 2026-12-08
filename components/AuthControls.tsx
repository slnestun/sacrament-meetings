import Link from 'next/link';
import { auth } from '@/auth';
import SignOutButton from './SignOutButton';

export default async function AuthControls() {
  const session = await auth();

  if (!session?.user) {
    return (
      <Link href="/login" className="rounded-md border border-[#556b4f] px-3 py-2 text-sm font-medium text-[#40523b] hover:bg-[#e8ede4]">
        Sign in
      </Link>
    );
  }

  return <SignOutButton />;
}

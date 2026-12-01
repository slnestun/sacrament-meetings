import { signOut } from '@/auth';

export default function SignOutButton() {
  return (
    <form
      action={async () => {
        'use server';
        await signOut({ redirectTo: '/meetings' });
      }}
    >
      <button type="submit" className="rounded-md border border-[#556b4f] px-3 py-2 font-medium text-[#40523b] hover:bg-[#e8ede4]">
        Sign out
      </button>
    </form>
  );
}

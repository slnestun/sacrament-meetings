import type { NextAuthConfig } from 'next-auth';

const protectedMeetingRoute = (pathname: string) =>
  pathname === '/meetings/new' || /^\/meetings\/\d+\/edit$/.test(pathname);

export const authConfig = {
  // Auth.js needs the request host to build credential callback URLs. Vercel
  // supplies a trusted host in production; this also supports local dev ports.
  trustHost: true,
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = Boolean(auth?.user);

      if (protectedMeetingRoute(nextUrl.pathname)) {
        return isLoggedIn;
      }

      if (isLoggedIn && nextUrl.pathname === '/login') {
        return Response.redirect(new URL('/meetings', nextUrl));
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;

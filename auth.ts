import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { authConfig } from './auth.config';

const credentialsSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        const ownerEmail = process.env.AUTH_USER_EMAIL;
        const ownerPasswordHash = process.env.AUTH_USER_PASSWORD_HASH;

        if (!parsed.success || !ownerEmail || !ownerPasswordHash) return null;

        const emailMatches = parsed.data.email.toLowerCase() === ownerEmail.toLowerCase();
        const passwordMatches = await bcrypt.compare(parsed.data.password, ownerPasswordHash);

        if (!emailMatches || !passwordMatches) return null;

        return {
          id: 'bishopric-administrator',
          name: 'Bishopric Administrator',
          email: ownerEmail,
        };
      },
    }),
  ],
});

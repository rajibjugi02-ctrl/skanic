import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { createUser, findUserByEmail, hashPassword } from "@/lib/user-store";
import type { UserProfile } from "@/lib/types";

export const isGoogleConfigured = Boolean(
  process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
);

const providers = [
  ...(isGoogleConfigured
    ? [
        Google({
          clientId: process.env.AUTH_GOOGLE_ID,
          clientSecret: process.env.AUTH_GOOGLE_SECRET,
        }),
      ]
    : []),
  Credentials({
    id: "credentials",
    name: "Akun SKANIC",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Kata Sandi", type: "password" },
      mode: { label: "Mode", type: "text" },
    },
    async authorize(credentials) {
      const mode = typeof credentials?.mode === "string" ? credentials.mode : "login";

      // Local development fallback when Google OAuth env vars are not configured
      if (mode === "dev-google") {
        const devEmail = "pengunjung.google@gmail.com";
        const existing = findUserByEmail(devEmail);
        const user =
          existing ??
          createUser({
            email: devEmail,
            name: "Pengunjung SKANIC2027",
            provider: "google",
          });

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          onboardingCompleted: user.onboardingCompleted,
          profile: user.profile,
        };
      }

      const email = typeof credentials?.email === "string" ? credentials.email.trim().toLowerCase() : "";
      const password = typeof credentials?.password === "string" ? credentials.password : "";

      if (!email || !password) {
        return null;
      }

      const existing = findUserByEmail(email);
      if (!existing) {
        return null;
      }

      if (existing.passwordHash && existing.passwordHash !== hashPassword(password)) {
        return null;
      }

      return {
        id: existing.id,
        email: existing.email,
        name: existing.name,
        onboardingCompleted: existing.onboardingCompleted,
        profile: existing.profile,
      };
    },
  }),
];

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET || "skanic-open-house-2027-dev-secret-key",
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers,
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google" && user.email) {
        const existing = findUserByEmail(user.email);
        if (!existing) {
          createUser({
            email: user.email,
            name: user.name || "Pengunjung SKANIC",
            provider: "google",
          });
        }
      }
      return true;
    },
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id ?? token.sub ?? "";
        token.email = user.email ?? token.email;
        token.name = user.name ?? token.name;

        const stored = user.email ? findUserByEmail(user.email) : undefined;
        token.onboardingCompleted = stored?.onboardingCompleted ?? user.onboardingCompleted ?? false;
        token.profile = stored?.profile ?? user.profile;
      } else if (token.email && !token.onboardingCompleted) {
        const stored = findUserByEmail(token.email as string);
        if (stored?.onboardingCompleted && stored.profile) {
          token.onboardingCompleted = true;
          token.profile = stored.profile;
          token.name = stored.profile.fullName || token.name;
        }
      }

      if (trigger === "update" && session) {
        const updatedProfile = (session as { profile?: UserProfile }).profile;
        if (updatedProfile) {
          token.profile = updatedProfile;
          token.name = updatedProfile.fullName;
          token.onboardingCompleted = true;
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.id as string) || token.sub || "";
        session.user.name = (token.name as string) || session.user.name;
        session.user.onboardingCompleted = Boolean(token.onboardingCompleted);
        session.user.profile = token.profile as UserProfile | undefined;
      }
      return session;
    },
  },
});

import crypto from "node:crypto";
import type { StoredUser, UserProfile } from "@/lib/types";

const globalForStore = globalThis as unknown as {
  __skanicUsers?: Map<string, StoredUser>;
};

function getStore(): Map<string, StoredUser> {
  if (!globalForStore.__skanicUsers) {
    const initial = new Map<string, StoredUser>();
    // Seeded local development account for quick testing
    initial.set("siswa@skanic.sch.id", {
      id: "demo-student-01",
      email: "siswa@skanic.sch.id",
      name: "Calon Siswa SKANIC",
      passwordHash: hashPassword("skanic2027"),
      provider: "credentials",
      onboardingCompleted: false,
    });
    globalForStore.__skanicUsers = initial;
  }
  return globalForStore.__skanicUsers;
}

export function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

export function findUserByEmail(email: string): StoredUser | undefined {
  return getStore().get(email.trim().toLowerCase());
}

export function createUser(params: {
  email: string;
  name: string;
  password?: string;
  provider: "credentials" | "google";
}): StoredUser {
  const normalizedEmail = params.email.trim().toLowerCase();
  const store = getStore();
  const existing = store.get(normalizedEmail);
  if (existing) {
    return existing;
  }

  const user: StoredUser = {
    id: crypto.randomUUID(),
    email: normalizedEmail,
    name: params.name.trim(),
    passwordHash: params.password ? hashPassword(params.password) : undefined,
    provider: params.provider,
    onboardingCompleted: false,
  };
  store.set(normalizedEmail, user);
  return user;
}

export function updateUserProfile(email: string, profile: UserProfile): StoredUser {
  const normalizedEmail = email.trim().toLowerCase();
  const store = getStore();
  const existing = store.get(normalizedEmail);

  if (!existing) {
    const created: StoredUser = {
      id: crypto.randomUUID(),
      email: normalizedEmail,
      name: profile.fullName,
      provider: "credentials",
      onboardingCompleted: true,
      profile,
    };
    store.set(normalizedEmail, created);
    return created;
  }

  const updated: StoredUser = {
    ...existing,
    name: profile.fullName,
    onboardingCompleted: true,
    profile,
  };
  store.set(normalizedEmail, updated);
  return updated;
}

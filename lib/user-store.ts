import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { StoredUser, UserProfile } from "@/lib/types";

const STORE_FILE = path.join(process.cwd(), ".skanic-users.json");

const globalForStore = globalThis as unknown as {
  __skanicUsers?: Map<string, StoredUser>;
};

function loadFromDisk(): Map<string, StoredUser> {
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

  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, "utf8");
      const parsed = JSON.parse(raw) as StoredUser[];
      if (Array.isArray(parsed)) {
        for (const u of parsed) {
          if (u && typeof u.email === "string") {
            initial.set(u.email.trim().toLowerCase(), u);
          }
        }
      }
    }
  } catch {
    // Ignore disk read errors and fall back to in-memory map
  }

  return initial;
}

function persistToDisk(store: Map<string, StoredUser>) {
  try {
    const list = Array.from(store.values());
    fs.writeFileSync(STORE_FILE, JSON.stringify(list, null, 2), "utf8");
  } catch {
    // Ignore disk write errors in read-only environments
  }
}

function getStore(): Map<string, StoredUser> {
  if (!globalForStore.__skanicUsers) {
    globalForStore.__skanicUsers = loadFromDisk();
  }
  return globalForStore.__skanicUsers;
}

export function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

export function findUserByEmail(email: string): StoredUser | undefined {
  const normalized = email.trim().toLowerCase();
  const store = getStore();
  const cached = store.get(normalized);
  if (cached) return cached;

  // Re-check disk in case another worker updated the file
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, "utf8");
      const parsed = JSON.parse(raw) as StoredUser[];
      if (Array.isArray(parsed)) {
        for (const u of parsed) {
          if (u && typeof u.email === "string") {
            store.set(u.email.trim().toLowerCase(), u);
          }
        }
      }
    }
  } catch {
    // Ignore
  }

  return store.get(normalized);
}

export function createUser(params: {
  email: string;
  name: string;
  password?: string;
  provider: "credentials" | "google";
}): StoredUser {
  const normalizedEmail = params.email.trim().toLowerCase();
  const store = getStore();
  const existing = findUserByEmail(normalizedEmail);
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
  persistToDisk(store);
  return user;
}

export function updateUserProfile(email: string, profile: UserProfile): StoredUser {
  const normalizedEmail = email.trim().toLowerCase();
  const store = getStore();
  const existing = findUserByEmail(normalizedEmail);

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
    persistToDisk(store);
    return created;
  }

  const updated: StoredUser = {
    ...existing,
    name: profile.fullName,
    onboardingCompleted: true,
    profile,
  };
  store.set(normalizedEmail, updated);
  persistToDisk(store);
  return updated;
}

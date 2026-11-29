import type { DefaultSession } from "next-auth";
import type { UserProfile } from "@/lib/types";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      onboardingCompleted: boolean;
      profile?: UserProfile;
    } & DefaultSession["user"];
  }

  interface User {
    onboardingCompleted?: boolean;
    profile?: UserProfile;
  }
}

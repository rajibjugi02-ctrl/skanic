import { LoginClient } from "@/components/auth/LoginClient";
import { isGoogleConfigured } from "@/lib/auth";

export default function LoginPage() {
  return <LoginClient isGoogleConfigured={isGoogleConfigured} />;
}

import LoginCard from "@/components/LoginCard";
import { RootLoginGate } from "@/features/auth/root-login-page";

export default function SignInPage() {
  return (
    <RootLoginGate>
      <LoginCard />
    </RootLoginGate>
  );
}
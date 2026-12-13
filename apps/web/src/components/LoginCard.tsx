"use client";

import { Source_Sans_3 } from "next/font/google";
import Link from "next/link";
import { FormEvent, Suspense, useId, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AiWarssLogo } from "@/components/brand/ai-warss-logo";
import {
  AuthCardFrame,
  authInputClass,
  authSubmitClass,
} from "@/components/auth-card-frame";
import { postAuthPath, routes } from "@/config/routes";
import { authApi } from "@/features/auth/auth-api";
import { setAuthenticatedUser } from "@/features/auth/auth-session";
import { authToastError } from "@/features/auth/auth-toast";
import { cn } from "@/lib/utils";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

function LoginCardInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next");
  const usernameId = useId();
  const passwordId = useId();
  const rememberId = useId();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);
    try {
      await authApi.login(username, password);
      const me = await authApi.me();
      setAuthenticatedUser(me);
      router.push(postAuthPath(Boolean(me.onboarding?.needed), next));
      router.refresh();
    } catch (caught: unknown) {
      const message =
        caught instanceof Error ? caught.message : "Invalid email/username or password.";
      setError(message);
      authToastError(message);
    } finally {
      setPending(false);
    }
  }

  const submitDisabled = pending || !username.trim() || password.length < 8;

  return (
    <div className={sourceSans.className}>
      <AuthCardFrame
        srTitle="Login to AI Warss"
        heroHeadingId="login-hero-heading"
        heroTitle={
          <>
            Welcome
            <br />
            Back.
          </>
        }
        heroBody="Train agents, capture flags, and climb the ranks on the AI Warss platform."
        onSubmit={onSubmit}
      >
        <Link href={routes.signIn} className="mb-8 inline-flex w-fit scale-110 origin-left" aria-label="AI Warss home">
          <AiWarssLogo size="md" showWordmark />
        </Link>

        <div className="w-full max-w-[400px]">
          <h2 className="text-[34px] font-bold tracking-tight text-[#f4f4f4]">Login</h2>
          <p className="mt-2 text-[14px] leading-relaxed text-[#8799b5]">
            Don&apos;t have an account?{" "}
            <Link
              href={routes.signUp}
              className="font-semibold text-[#ff6b6b] hover:text-[#ff8585] hover:underline"
            >
              Create your account
            </Link>
          </p>

          <div className="mt-8 flex flex-col gap-5">
            <div>
              <label className="sr-only" htmlFor={usernameId}>
                Username
              </label>
              <input
                id={usernameId}
                name="username"
                type="text"
                autoComplete="username"
                required
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={authInputClass}
              />
            </div>
            <div>
              <label className="sr-only" htmlFor={passwordId}>
                Password
              </label>
              <input
                id={passwordId}
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={authInputClass}
              />
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <label
              htmlFor={rememberId}
              className="flex cursor-pointer items-center gap-2.5 text-[14px] text-[#a4b1cd]"
            >
              <input
                id={rememberId}
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="sr-only"
              />
              <span
                className={cn(
                  "flex size-4 items-center justify-center rounded-[4px] border",
                  remember ? "border-[#ff4d4d] bg-[#ff4d4d]" : "border-[#3a4556] bg-[#1e2939]",
                )}
                aria-hidden
              >
                {remember ? (
                  <svg className="size-2.5 text-white" viewBox="0 0 12 10" fill="none">
                    <path
                      d="M1 5.2L4.2 8.4L11 1.2"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : null}
              </span>
              Remember Me
            </label>
            <Link href="/magic-link" className="text-[14px] text-[#8799b5] hover:text-[#ff6b6b]">
              Forgot password?
            </Link>
          </div>

          {error ? (
            <p role="alert" className="mt-3 text-[14px] text-[#f87171]">
              {error}
            </p>
          ) : null}

          <div className="mt-8 flex w-full justify-end">
            <button type="submit" disabled={submitDisabled} className={authSubmitClass(submitDisabled)}>
              {pending ? "…" : "LOGIN"}
            </button>
          </div>
        </div>
      </AuthCardFrame>
    </div>
  );
}

export default function LoginCard() {
  return (
    <Suspense fallback={null}>
      <LoginCardInner />
    </Suspense>
  );
}
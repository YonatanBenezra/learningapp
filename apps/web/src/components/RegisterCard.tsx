"use client";

import { Source_Sans_3 } from "next/font/google";
import Link from "next/link";
import { Check } from "lucide-react";
import { FormEvent, Suspense, useEffect, useId, useMemo, useState } from "react";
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

const TAKEN_USERNAMES = new Set(["admin", "jewel", "taken", "aiwarss"]);

function RegisterCardInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const usernameId = useId();
  const emailId = useId();
  const passwordId = useId();
  const termsId = useId();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(true);
  const [termsError, setTermsError] = useState(false);
  const [usernameState, setUsernameState] = useState<"idle" | "checking" | "valid" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const rules = useMemo(
    () => ({
      length: password.length >= 12,
      number: /\d/.test(password),
      symbol: /[^A-Za-z0-9]/.test(password),
    }),
    [password],
  );

  const metCount = [rules.length, rules.number, rules.symbol].filter(Boolean).length;
  const filledSegments = metCount === 3 ? 4 : metCount === 2 ? 2 : metCount === 1 ? 1 : 0;

  useEffect(() => {
    const slug = username.trim().toLowerCase();
    if (slug.length < 3) {
      setUsernameState("idle");
      return;
    }
    setUsernameState("checking");
    const timer = window.setTimeout(() => {
      setUsernameState(TAKEN_USERNAMES.has(slug) ? "error" : "valid");
    }, 400);
    return () => window.clearTimeout(timer);
  }, [username]);

  const ready =
    username.trim().length >= 3 &&
    usernameState === "valid" &&
    email.trim().length > 3 &&
    password.length >= 8 &&
    metCount >= 2 &&
    terms;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (!terms) {
      setTermsError(true);
      return;
    }
    setTermsError(false);
    setPending(true);
    try {
      await authApi.register({ username: username.trim(), email: email.trim(), password });
      const me = await authApi.me();
      setAuthenticatedUser(me);
      router.push(postAuthPath(Boolean(me.onboarding?.needed), searchParams.get("next")));
      router.refresh();
    } catch (caught: unknown) {
      const message =
        caught instanceof Error ? caught.message : "Could not create your account.";
      setError(message);
      authToastError(message);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className={sourceSans.className}>
      <AuthCardFrame
        srTitle="Register for AI Warss"
        heroHeadingId="register-hero-heading"
        heroTitle={
          <>
            Join
            <br />
            AI Warss.
          </>
        }
        heroBody="Create an account to practice agent challenges, join CTFs, and track your ranking on the platform."
        cardMinHeight="md:min-h-[640px] md:h-[640px]"
        onSubmit={onSubmit}
      >
        <Link href={routes.signIn} className="mb-8 inline-flex w-fit scale-110 origin-left" aria-label="AI Warss">
          <AiWarssLogo size="md" showWordmark />
        </Link>

        <div className="w-full max-w-[400px]">
          <h2 className="text-[34px] font-bold tracking-tight text-[#f4f4f4]">Register</h2>
          <p className="mt-2 text-[14px] leading-relaxed text-[#8799b5]">
            Already have an account?{" "}
            <Link
              href={routes.signIn}
              className="font-semibold text-[#ff6b6b] hover:text-[#ff8585] hover:underline"
            >
              Sign in
            </Link>
          </p>

          <div className="mt-8 flex flex-col gap-4">
            <div>
              <label className="sr-only" htmlFor={usernameId}>
                Username
              </label>
              <div className="relative">
                <input
                  id={usernameId}
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={cn(
                    authInputClass,
                    usernameState === "error" && "border-[#f87171]",
                    usernameState === "valid" && "border-[#ff4d4d]/50",
                  )}
                />
                {usernameState === "valid" ? (
                  <Check
                    className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-[#ff4d4d]"
                    aria-hidden
                  />
                ) : null}
              </div>
              {usernameState === "error" ? (
                <p className="mt-1.5 text-[13px] text-[#f87171]">Username is not available</p>
              ) : usernameState === "checking" ? (
                <p className="mt-1.5 text-[13px] text-[#8799b5]">Checking…</p>
              ) : null}
            </div>

            <div>
              <label className="sr-only" htmlFor={emailId}>
                Email
              </label>
              <input
                id={emailId}
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                autoComplete="new-password"
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={authInputClass}
              />
            </div>

            {password.length > 0 ? (
              <div className="flex gap-1.5" aria-hidden>
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-[#263243]">
                    <span
                      className="block h-full rounded-full bg-[#ff4d4d] transition-all"
                      style={{ width: i < filledSegments ? "100%" : "0%" }}
                    />
                  </span>
                ))}
              </div>
            ) : null}

            <label
              htmlFor={termsId}
              className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-relaxed text-[#a4b1cd]"
            >
              <input
                id={termsId}
                type="checkbox"
                checked={terms}
                onChange={(e) => {
                  setTerms(e.target.checked);
                  if (e.target.checked) setTermsError(false);
                }}
                className="sr-only"
              />
              <span
                className={cn(
                  "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-[4px] border",
                  terms ? "border-[#ff4d4d] bg-[#ff4d4d]" : "border-[#3a4556] bg-[#1e2939]",
                )}
                aria-hidden
              >
                {terms ? (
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
              <span>
                I accept the{" "}
                <Link href={routes.home} className="text-[#ff6b6b] underline hover:text-[#ff8585]">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href={routes.home} className="text-[#ff6b6b] underline hover:text-[#ff8585]">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {termsError ? (
              <p className="text-[13px] text-[#f87171]">Accept the terms to continue.</p>
            ) : null}
          </div>

          {error ? (
            <p role="alert" className="mt-3 text-[14px] text-[#f87171]">
              {error}
            </p>
          ) : null}

          <div className="mt-8 flex w-full justify-end">
            <button
              type="submit"
              disabled={pending || !ready}
              className={authSubmitClass(pending || !ready)}
            >
              {pending ? "…" : "REGISTER"}
            </button>
          </div>
        </div>
      </AuthCardFrame>
    </div>
  );
}

export default function RegisterCard() {
  return (
    <Suspense fallback={null}>
      <RegisterCardInner />
    </Suspense>
  );
}
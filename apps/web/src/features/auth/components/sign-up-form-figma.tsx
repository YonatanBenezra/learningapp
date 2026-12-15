"use client";

import { Check } from "lucide-react";
import { FormEvent, Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { postAuthPath, routes } from "@/config/routes";
import { authApi } from "@/features/auth/auth-api";
import { setAuthenticatedUser } from "@/features/auth/auth-session";
import { authToastError } from "@/features/auth/auth-toast";
import {
  AuthCheckbox,
  AuthField,
  AuthFormIntro,
  AuthInlineError,
  AuthPageTitle,
  AuthSubmitButton,
  AuthTextInput,
} from "./auth-form-primitives";

const TAKEN_USERNAMES = new Set(["admin", "jewel", "taken", "aiwarss"]);

export function SignUpFormFigma() {
  return (
    <Suspense fallback={null}>
      <SignUpFormInner />
    </Suspense>
  );
}

function SignUpFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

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
    metCount >= 2;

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
    <>
      <AuthPageTitle>Register</AuthPageTitle>
      <AuthFormIntro mode="sign-up" />
      <form className="lp-auth-pro-fields" onSubmit={onSubmit} noValidate>
        <AuthField
          label="Username"
          labelFor="sign-up-username"
          state={usernameState === "valid" ? "valid" : usernameState === "error" ? "error" : "default"}
          helper={
            usernameState === "error"
              ? "Username is not available"
              : usernameState === "checking"
                ? "Checking…"
                : undefined
          }
          helperState={usernameState === "error" ? "error" : "default"}
          trail={
            usernameState === "valid" ? (
              <Check size={18} className="text-[#6d5dfc]" aria-hidden />
            ) : null
          }
        >
          <AuthTextInput
            id="sign-up-username"
            name="username"
            type="text"
            required
            autoComplete="username"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </AuthField>

        <AuthField label="Email" labelFor="sign-up-email">
          <AuthTextInput
            id="sign-up-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </AuthField>

        <AuthField label="Password" labelFor="sign-up-password">
          <AuthTextInput
            id="sign-up-password"
            name="password"
            type="password"
            required
            autoComplete="new-password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </AuthField>

        {password.length > 0 ? (
          <div className="lp-auth-pro-strength" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <span key={i}>
                <i style={{ width: i < filledSegments ? "100%" : "0%" }} />
              </span>
            ))}
          </div>
        ) : null}

        <AuthCheckbox
          id="sign-up-terms"
          checked={terms}
          onChange={(next) => {
            setTerms(next);
            if (next) setTermsError(false);
          }}
          label={
            <>
              I accept the <Link href={routes.home}>Terms</Link> and{" "}
              <Link href={routes.home}>Privacy Policy</Link>.
            </>
          }
        />
        {termsError ? (
          <p className="lp-auth-pro-helper is-error">Accept the terms to continue.</p>
        ) : null}

        {error ? <AuthInlineError message={error} /> : null}

        <AuthSubmitButton
          pending={pending}
          idleLabel="Register"
          pendingLabel="Creating…"
          disabled={!ready}
        />
      </form>
    </>
  );
}
"use client";

import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { postAuthPath } from "@/config/routes";
import { authApi } from "@/features/auth/auth-api";
import { setAuthenticatedUser } from "@/features/auth/auth-session";
import { authToastError } from "@/features/auth/auth-toast";
import {
  AuthField,
  AuthFormIntro,
  AuthInlineError,
  AuthOAuthRow,
  AuthPageTitle,
  AuthPasswordToggle,
  AuthRememberForgot,
  AuthSubmitButton,
  AuthTextInput,
} from "./auth-form-primitives";

export function SignInFormFigma() {
  return (
    <Suspense fallback={null}>
      <SignInFormInner />
    </Suspense>
  );
}

function SignInFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next");

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const ready = login.trim().length > 0 && password.length >= 8;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);
    try {
      await authApi.login(login, password);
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

  return (
    <>
      <AuthPageTitle>Login</AuthPageTitle>
      <AuthFormIntro mode="sign-in" />
      <form className="lp-auth-pro-fields" onSubmit={onSubmit} noValidate>
        <AuthField label="Username" labelFor="sign-in-login">
          <AuthTextInput
            id="sign-in-login"
            name="login"
            type="text"
            required
            autoComplete="username"
            placeholder="Username"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
          />
        </AuthField>

        <AuthField
          label="Password"
          labelFor="sign-in-password"
          trail={<AuthPasswordToggle visible={showPassword} onToggle={() => setShowPassword((v) => !v)} />}
        >
          <AuthTextInput
            id="sign-in-password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </AuthField>

        <AuthRememberForgot remember={remember} onRemember={setRemember} />

        {error ? <AuthInlineError message={error} /> : null}

        <AuthSubmitButton
          pending={pending}
          idleLabel="Login"
          pendingLabel="Logging in…"
          disabled={!ready}
        />
      </form>
      <AuthOAuthRow />
    </>
  );
}
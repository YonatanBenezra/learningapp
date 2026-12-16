"use client";

import Link from "next/link";
import { FormEvent, Suspense, useId, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AiWarssLogo } from "@/components/brand/ai-warss-logo";
import {
  AuthCardFrame,
  authInputClass,
  authSubmitClass,
} from "@/components/auth-card-frame";
import { authCardSans } from "@/config/app-fonts";
import { routes } from "@/config/routes";
import { authApi } from "@/features/auth/auth-api";
import { authToastError } from "@/features/auth/auth-toast";

function ResetPasswordCardInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const passwordId = useId();
  const confirmId = useId();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (!token) {
      setError("Reset link is invalid. Request a new one from forgot password.");
      return;
    }
    setPending(true);
    try {
      await authApi.resetPassword(token, password);
      router.push(routes.signIn);
      router.refresh();
    } catch (caught: unknown) {
      const message =
        caught instanceof Error ? caught.message : "Could not reset password.";
      setError(message);
      authToastError(message);
    } finally {
      setPending(false);
    }
  }

  const submitDisabled =
    pending || password.length < 8 || confirm.length < 8 || !token.trim();

  return (
    <div className={authCardSans.className}>
      <AuthCardFrame
        srTitle="Reset password — AI Warss"
        heroHeadingId="reset-hero-heading"
        heroTitle={
          <>
            Choose a new
            <br />
            password.
          </>
        }
        heroBody="Use at least 8 characters. You will sign in with this password on your next visit."
        onSubmit={onSubmit}
      >
        <Link
          href={routes.signIn}
          className="mb-8 inline-flex w-fit scale-110 origin-left"
          aria-label="AI Warss home"
        >
          <AiWarssLogo size="md" showWordmark />
        </Link>

        <div className="w-full max-w-[400px]">
          <h2 className="mb-2 text-[28px] font-bold leading-tight text-[#f4f4f4]">New password</h2>
          <p className="mb-8 text-[15px] text-[#8799b5]">Enter and confirm your new password.</p>

          {!token ? (
            <p className="mb-6 text-[14px] text-[#f87171]">
              This reset link is missing or invalid.{" "}
              <Link href={routes.forgotPassword} className="text-[#ff6b6b] underline-offset-2 hover:underline">
                Request a new link
              </Link>
              .
            </p>
          ) : null}

          <label htmlFor={passwordId} className="mb-2 block text-[13px] font-semibold text-[#8799b5]">
            New password
          </label>
          <input
            id={passwordId}
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={authInputClass}
          />

          <label htmlFor={confirmId} className="mb-2 mt-5 block text-[13px] font-semibold text-[#8799b5]">
            Confirm password
          </label>
          <input
            id={confirmId}
            name="confirm"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className={authInputClass}
          />

          {error ? (
            <p role="alert" className="mt-3 text-[14px] text-[#f87171]">
              {error}
            </p>
          ) : null}

          <div className="mt-8 flex w-full justify-end">
            <button type="submit" disabled={submitDisabled} className={authSubmitClass(submitDisabled)}>
              {pending ? "…" : "UPDATE"}
            </button>
          </div>
        </div>
      </AuthCardFrame>
    </div>
  );
}

export default function ResetPasswordCard() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordCardInner />
    </Suspense>
  );
}
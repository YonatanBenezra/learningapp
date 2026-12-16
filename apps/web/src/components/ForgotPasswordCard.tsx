"use client";

import Link from "next/link";
import { FormEvent, Suspense, useId, useState } from "react";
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

function ForgotPasswordCardInner() {
  const emailId = useId();
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [devToken, setDevToken] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);
    try {
      const result = await authApi.forgotPassword(email.trim());
      setSubmitted(true);
      setDevToken(result.token ?? null);
    } catch (caught: unknown) {
      const message =
        caught instanceof Error ? caught.message : "Could not send reset instructions.";
      setError(message);
      authToastError(message);
    } finally {
      setPending(false);
    }
  }

  const submitDisabled = pending || !email.trim().includes("@");

  return (
    <div className={authCardSans.className}>
      <AuthCardFrame
        srTitle="Forgot password — AI Warss"
        heroHeadingId="forgot-hero-heading"
        heroTitle={
          <>
            Reset your
            <br />
            access.
          </>
        }
        heroBody="Enter the email on your account and we will send password reset instructions."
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
          {submitted ? (
            <div className="space-y-4 text-left">
              <h2 className="text-[28px] font-bold leading-tight text-[#f4f4f4]">Check your email</h2>
              <p className="text-[15px] leading-relaxed text-[#8799b5]">
                We sent password reset instructions to{" "}
                <span className="text-[#f4f4f4]">{email.trim()}</span>. Check your inbox and spam
                folder.
              </p>
              {devToken ? (
                <p className="rounded-xl border border-[#263243] bg-[#1e2939] p-4 text-[13px] leading-relaxed text-[#a4b1cd]">
                  Dev only:{" "}
                  <Link
                    href={`${routes.resetPassword}?token=${encodeURIComponent(devToken)}`}
                    className="font-semibold text-[#ff6b6b] underline-offset-2 hover:underline"
                  >
                    Open reset link
                  </Link>
                </p>
              ) : null}
              <Link
                href={routes.signIn}
                className="inline-block text-[14px] font-semibold text-[#ff6b6b] hover:text-[#ff8585]"
              >
                Back to sign in
              </Link>
            </div>
          ) : (
            <>
              <h2 className="mb-2 text-[28px] font-bold leading-tight text-[#f4f4f4]">
                Forgot password?
              </h2>
              <p className="mb-8 text-[15px] text-[#8799b5]">
                We will email you a secure link to set a new password.
              </p>

              <label htmlFor={emailId} className="mb-2 block text-[13px] font-semibold text-[#8799b5]">
                Email
              </label>
              <input
                id={emailId}
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={authInputClass}
              />

              {error ? (
                <p role="alert" className="mt-3 text-[14px] text-[#f87171]">
                  {error}
                </p>
              ) : null}

              <div className="mt-8 flex w-full items-center justify-between gap-4">
                <Link href={routes.signIn} className="text-[14px] text-[#8799b5] hover:text-[#ff6b6b]">
                  Back to sign in
                </Link>
                <button type="submit" disabled={submitDisabled} className={authSubmitClass(submitDisabled)}>
                  {pending ? "…" : "SEND LINK"}
                </button>
              </div>
            </>
          )}
        </div>
      </AuthCardFrame>
    </div>
  );
}

export default function ForgotPasswordCard() {
  return (
    <Suspense fallback={null}>
      <ForgotPasswordCardInner />
    </Suspense>
  );
}
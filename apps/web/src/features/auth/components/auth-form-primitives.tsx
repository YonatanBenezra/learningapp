"use client";

import Link from "next/link";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { routes } from "@/config/routes";
import { cn } from "@/lib/utils";

export function AuthPageTitle({ children }: { children: ReactNode }) {
  return <h1 className="lp-auth-pro-heading">{children}</h1>;
}

export function AuthFormIntro({ mode }: { mode: "sign-in" | "sign-up" }) {
  const isSignUp = mode === "sign-up";
  return (
    <p className="lp-auth-split-lead">
      {isSignUp ? (
        <>
          Already have an account? <Link href={routes.signIn}>Sign in</Link>
        </>
      ) : (
        <>
          Don&apos;t have an account? <Link href={routes.signUp}>Create your account</Link>
        </>
      )}
    </p>
  );
}

export function AuthModeSwitch() {
  return null;
}

export function AuthOAuthRow() {
  return (
    <div className="lp-auth-split-social">
      <span>Or login with</span>
      <div className="lp-auth-split-social-btns">
        <button
          type="button"
          className="lp-auth-split-social-btn lp-auth-split-social-btn--facebook"
          disabled
          aria-label="Continue with Facebook (coming soon)"
          title="Coming soon"
        >
          f
        </button>
        <button
          type="button"
          className="lp-auth-split-social-btn lp-auth-split-social-btn--x"
          disabled
          aria-label="Continue with X (coming soon)"
          title="Coming soon"
        >
          𝕏
        </button>
      </div>
    </div>
  );
}

export function AuthEmailDivider() {
  return null;
}

export function AuthFormFoot({ mode }: { mode: "sign-in" | "sign-up" }) {
  const isSignUp = mode === "sign-up";
  return (
    <p className="lp-auth-pro-switch">
      {isSignUp ? (
        <>
          Already have an account? <Link href={routes.signIn}>Sign in</Link>
        </>
      ) : (
        <>
          Don&apos;t have an account? <Link href={routes.signUp}>Register</Link>
        </>
      )}
    </p>
  );
}

export function AuthRememberForgot({
  remember,
  onRemember,
  forgotHref = "/forgot-password",
}: {
  remember: boolean;
  onRemember: (v: boolean) => void;
  forgotHref?: string;
}) {
  return (
    <div className="lp-auth-pro-meta-row">
      <label className="lp-auth-pro-check">
        <input type="checkbox" checked={remember} onChange={(e) => onRemember(e.target.checked)} />
        <span>Remember me</span>
      </label>
      <Link href={forgotHref} className="lp-auth-pro-link">
        Forgot password?
      </Link>
    </div>
  );
}

export function AuthField({
  label,
  labelFor,
  helper,
  helperState = "default",
  state = "default",
  icon: Icon,
  trail,
  children,
}: {
  label: string;
  labelFor: string;
  helper?: string;
  helperState?: "default" | "valid" | "error";
  state?: "default" | "valid" | "error";
  icon?: LucideIcon;
  trail?: ReactNode;
  children: ReactNode;
}) {
  const helperId = helper ? `${labelFor}-helper` : undefined;
  return (
    <div className="lp-auth-pro-field">
      <label className="lp-auth-pro-label--sr" htmlFor={labelFor}>
        {label}
      </label>
      <div
        className={cn(
          "lp-auth-pro-control",
          state === "valid" && "is-valid",
          state === "error" && "is-error",
        )}
      >
        {Icon ? <Icon size={18} className="lp-auth-pro-control-icon" aria-hidden /> : null}
        {children}
        {trail}
      </div>
      {helper ? (
        <p
          id={helperId}
          className={cn(
            "lp-auth-pro-helper",
            helperState === "valid" && "is-valid",
            helperState === "error" && "is-error",
          )}
        >
          {helper}
        </p>
      ) : null}
    </div>
  );
}

export function AuthTextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className="lp-auth-pro-input" {...props} />;
}

export function AuthPasswordToggle({
  visible,
  onToggle,
}: {
  visible: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className="lp-auth-pro-eye"
      aria-pressed={visible}
      aria-label={visible ? "Hide password" : "Show password"}
      onClick={onToggle}
    >
      {visible ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  );
}

export function AuthCheckbox({
  id,
  checked,
  onChange,
  label,
}: {
  id: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  label: ReactNode;
  error?: boolean;
}) {
  return (
    <label className="lp-auth-pro-terms" htmlFor={id}>
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

export function AuthSubmitButton({
  pending,
  idleLabel,
  pendingLabel,
  disabled,
}: {
  pending: boolean;
  success?: boolean;
  idleLabel: string;
  pendingLabel: string;
  disabled?: boolean;
  index?: number;
}) {
  const ready = !disabled && !pending;
  return (
    <button
      type="submit"
      className={cn("lp-auth-pro-submit", ready && "is-ready")}
      disabled={disabled || pending}
    >
      {pending ? (
        <>
          <Loader2 className="size-5 animate-spin" aria-hidden />
          {pendingLabel}
        </>
      ) : (
        idleLabel
      )}
    </button>
  );
}

export function AuthInlineError({ message }: { message: string }) {
  return (
    <p role="alert" className="lp-auth-pro-error">
      {message}
    </p>
  );
}

export function AuthFieldLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("lp-auth-pro-link", className)}>
      {children}
    </Link>
  );
}

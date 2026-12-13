"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AiWarssLogo } from "@/components/brand/ai-warss-logo";
import { routes } from "@/config/routes";
import "@/features/auth/auth-pro.css";

type AuthLayoutProps = {
  children: ReactNode;
};

function authModeFromPath(pathname: string): "sign-in" | "sign-up" {
  return /sign-up|register/i.test(pathname) ? "sign-up" : "sign-in";
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const pathname = usePathname();
  const mode = authModeFromPath(pathname ?? "/");
  const hero =
    mode === "sign-in"
      ? {
          title: "Welcome Back.",
          body: "Pick up where you left off — challenges, contests, and your progress are waiting in your workspace.",
        }
      : {
          title: "Join AI Warss.",
          body: "Create an account to practice agent challenges, join CTFs, and track your ranking on the platform.",
        };

  return (
    <div className="lp-auth-split">
      <div className="lp-auth-split-card">
        <div className="lp-auth-split-form">
          <Link href={routes.home} className="lp-auth-split-logo" aria-label="AI Warss home">
            <AiWarssLogo size="sm" showWordmark />
          </Link>
          <div className="lp-auth-split-form-body">{children}</div>
        </div>

        <aside className="lp-auth-split-hero" aria-labelledby="auth-hero-title">
          <div className="lp-auth-split-hero-mesh" aria-hidden />
          <div className="lp-auth-split-hero-content">
            <h2 id="auth-hero-title" className="lp-auth-split-hero-title">
              {hero.title}
            </h2>
            <p className="lp-auth-split-hero-body">{hero.body}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
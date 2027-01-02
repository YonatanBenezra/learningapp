"use client";

import { authUserInitials, useAuthSession } from "@/features/auth/use-auth-session";
import { avatarColorForName } from "@/features/contests/arena/lib/categories";

export function OperatorAvatarCard() {
  const { user, signedIn } = useAuthSession();
  const label = user?.displayName?.trim() || user?.email?.split("@")[0] || "Operator";
  const initials = signedIn && user ? authUserInitials(user) : "LP";

  return (
    <div className="ap-avatar-card">
      <span
        className="flex size-[4.5rem] items-center justify-center rounded-full text-xl font-semibold text-white shadow-sm ring-2 ring-[var(--ap-border)] ring-offset-2 ring-offset-[var(--ap-surface)]"
        style={{ backgroundColor: avatarColorForName(label) }}
        aria-hidden
      >
        {initials}
      </span>
      <p className="ap-avatar-card__name">{label}</p>
      <p className="ap-operator-strip__meta">Solo operator</p>
    </div>
  );
}
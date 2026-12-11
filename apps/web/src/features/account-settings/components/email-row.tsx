"use client";

import { SettingsButton } from "@/features/account-settings/components/settings-button";

type EmailRowProps = {
  email: string;
  onChangeEmail?: () => void;
};

export function EmailRow({ email, onChangeEmail }: EmailRowProps) {
  return (
    <div className="lp-stg-inset-card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-base font-medium text-platform-text">
          {email} <span className="text-platform-muted">— Primary</span>
        </p>
        <p className="mt-1 max-w-xl text-sm text-platform-muted">
          This email will be used for sign in, account-related notifications and security settings.
        </p>
      </div>
      <SettingsButton type="button" onClick={onChangeEmail}>
        Change email
      </SettingsButton>
    </div>
  );
}
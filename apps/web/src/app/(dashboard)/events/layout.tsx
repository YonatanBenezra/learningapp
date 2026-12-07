import { DashboardHtbShell } from "@/features/dashboard/components/dashboard-htb-shell";
import { wixMadeforText } from "@/config/app-fonts";
import { cn } from "@/lib/utils";

/** HTB dashboard chrome (top nav) — same as Contests hub. */
export default function CtfEventsDetailLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn(wixMadeforText.variable, wixMadeforText.className)}>
      <DashboardHtbShell>{children}</DashboardHtbShell>
    </div>
  );
}

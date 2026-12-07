import { DashboardHtbShell } from "@/features/dashboard/components/dashboard-htb-shell";
import { wixMadeforText } from "@/config/app-fonts";
import { cn } from "@/lib/utils";

/** Run and trace pages carry the signed-in app navbar, like the practice hub. */
export default function RunsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn(wixMadeforText.variable, wixMadeforText.className)}>
      <DashboardHtbShell>{children}</DashboardHtbShell>
    </div>
  );
}

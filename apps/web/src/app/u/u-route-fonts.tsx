import { wixMadeforText } from "@/config/app-fonts";
import { cn } from "@/lib/utils";

export function URouteFontScope({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        wixMadeforText.variable,
        wixMadeforText.className,
        "min-h-full bg-[#07090D] [--font-ep-body:var(--font-wix-madefor-text)] [--font-ep-heading:var(--font-wix-madefor-text)] [--font-ep-mono:var(--font-wix-madefor-text)]",
      )}
    >
      {children}
    </div>
  );
}

import { AiWarssLogo } from "@/components/brand/ai-warss-logo";
import { brand } from "@/config/brand";

type LcLogoProps = {
  className?: string;
};

export function LcLogo({ className }: LcLogoProps) {
  return (
    <span className={`ag-lc-logo-wrap${className ? ` ${className}` : ""}`}>
      <AiWarssLogo
        size="md"
        showWordmark
        wordmarkClassName="ag-lc-logo-name"
        className="ag-lc-logo-mark"
      />
    </span>
  );
}

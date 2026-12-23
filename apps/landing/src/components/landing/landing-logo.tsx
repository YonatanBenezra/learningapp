import Link from "next/link";
import { AiWarssLogo } from "@/components/brand/ai-warss-logo";

/** Nav lockup — matches web hub navbar (`AiWarssLogo` size sm). */
export function LandingLogo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center">
      <AiWarssLogo size="sm" className={className} />
    </Link>
  );
}
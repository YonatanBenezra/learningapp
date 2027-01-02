import Link from "next/link";
import { routes } from "@/config/routes";

export function ScoreboardEmpty({ slug }: { slug: string }) {
  return (
    <div className="lp-sb-container flex flex-col items-center gap-4 py-24 text-center">
      <p className="lp-sb-heading">No scores yet</p>
      <p className="lp-sb-subtext max-w-md">
        When operators submit solves, ranks and the progression chart will appear here.
      </p>
      <Link
        href={routes.contestPlay(slug)}
        className="lp-sb-btn-primary mt-2"
      >
        Enter contest
      </Link>
    </div>
  );
}

"use client";

export function ScoreboardError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="lp-sb-container flex flex-col items-center gap-4 py-24 text-center">
      <p className="lp-sb-heading">Could not load scoreboard</p>
      <p className="lp-sb-subtext">Check your connection and try again.</p>
      <button
        type="button"
        onClick={onRetry}
        className="lp-sb-btn-ghost px-4"
      >
        Retry
      </button>
    </div>
  );
}
